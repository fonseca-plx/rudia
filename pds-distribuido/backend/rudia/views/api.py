from rest_framework import viewsets, status, generics
from rest_framework.decorators import action
from rest_framework.response import Response
from django.core.exceptions import ValidationError
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.db.models import Q
from datetime import datetime
from ..models import Rudiero, Servico, Roteiro, Cidade, AvalicaoServico
from ..serializers import (
    RudieroSerializer, 
    CidadeSimplesSerializer,
    ServicoListaSerializer,
    ServicoDetalheSerializer,
    RoteiroCompletoSerializer,
    AvaliacaoCompletaSerializer
)
from ..services.criar_roteiro_personalizado import CriarRoteiroPersonalizadoService

class RudieroViewSet(viewsets.ModelViewSet):
    """ViewSet para gerenciar Rudieros (viajantes)"""
    queryset = Rudiero.objects.all()
    serializer_class = RudieroSerializer
    permission_classes = [IsAuthenticated]

class CidadeViewSet(viewsets.ReadOnlyModelViewSet):
    """ViewSet para listagem de cidades - GET /cidade"""
    queryset = Cidade.objects.all()
    serializer_class = CidadeSimplesSerializer
    permission_classes = [AllowAny]

class AvaliacaoViewSet(viewsets.ModelViewSet):
    """ViewSet para avaliações"""
    queryset = AvalicaoServico.objects.all()
    serializer_class = AvaliacaoCompletaSerializer
    permission_classes = [AllowAny] # Alterar conforme necessidade

class ServicoViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet para serviços:
    - GET /servico - Lista serviços ativos
    - GET /servico/{id} - Detalhes de um serviço
    - GET /servico/{categoria} - Filtra por categoria com query params
    """
    permission_classes = [AllowAny]
    
    def get_queryset(self):
        queryset = Servico.objects.filter(ativo=True)
        
        # Filtros para endpoint /servico/{categoria}
        destino = self.request.query_params.get('cidade_destino')
        data_partida = self.request.query_params.get('data_partida')
        data_retorno = self.request.query_params.get('data_retorno')
        viajantes = self.request.query_params.get('viajantes')
        
        if destino:
            queryset = queryset.filter(cidade_id=destino)
        
        if viajantes:
            try:
                num_viajantes = int(viajantes)
                queryset = queryset.filter(
                    Q(capacidade_maxima__gte=num_viajantes) | Q(capacidade_maxima__isnull=True)
                )
            except ValueError:
                pass
        
        return queryset
    
    def get_serializer_class(self):
        if self.action == 'retrieve':
            return ServicoDetalheSerializer
        return ServicoListaSerializer
    
    @action(detail=False, methods=['get'], url_path=r'categoria/(?P<categoria_nome>[^/.]+)')
    def por_categoria(self, request, categoria_nome=None):
        """Endpoint /servico/categoria/{nome}?destino=id&data_partida=string&data_retorno=string&viajantes=number"""
        queryset = self.get_queryset()
        
        # Filtrar por categoria
        if categoria_nome:
            queryset = queryset.filter(categoria__nome__iexact=categoria_nome)
        
        serializer = ServicoListaSerializer(queryset, many=True, context={'request': request})
        return Response(serializer.data)

class RoteiroViewSet(viewsets.ModelViewSet):
    """
    ViewSet para roteiros:
    - POST /roteiro - Cria um novo roteiro
    - GET /roteiro - Lista roteiros do usuário autenticado
    - GET /roteiro/{id} - Detalhes de um roteiro
    """
    queryset = Roteiro.objects.all()
    serializer_class = RoteiroCompletoSerializer
    permission_classes = [AllowAny]

    # def get_queryset(self):
    #     user = self.request.user
    #     if hasattr(user, 'rudiero'):
    #         return Roteiro.objects.filter(rudiero=user.rudiero)
    #     return Roteiro.objects.none()
    
    def perform_create(self, serializer):
        """Associa automaticamente o rudiero autenticado ao roteiro"""
        if hasattr(self.request.user, 'rudiero'):
            serializer.save(rudiero=self.request.user.rudiero)
        else:
            serializer.save() 

    def create(self, request):
        """Criar roteiro usando o service com validações completas"""
        try:
            # Verifica se rudiero foi passado no body da req, caso contrário atribui a partir do user autenticado
            dados_roteiro = request.data.copy()
            if 'rudiero' not in dados_roteiro and hasattr(request.user, 'rudiero'):
                dados_roteiro['rudiero'] = request.user.rudiero.id

            roteiro = CriarRoteiroPersonalizadoService.validar_dados(dados_roteiro)

            serializer = self.get_serializer(roteiro)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        except ValidationError as e:
            return Response({"errors": e.message_dict}, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
        