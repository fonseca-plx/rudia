from rest_framework import viewsets, status, generics
from rest_framework.decorators import action
from rest_framework.response import Response
from django.core.exceptions import ValidationError
from rest_framework.permissions import IsAuthenticated
from ..models import Rudiero, Servico, Roteiro
from ..serializers import RudieroSerializer, ServicoSerializer, RoteiroSerializer
from ..services.criar_roteiro_personalizado import CriarRoteiroPersonalizadoService

# essa view servira para fazer
class RudieroViewSet(viewsets.ModelViewSet):
    queryset = Rudiero.objects.all()
    serializer_class = RudieroSerializer
    permission_classes = [IsAuthenticated]

# class ServicoViewSet(viewsets.ModelViewSet):
#     queryset = Servico.objects.filter(ativo=True)[:10] # Obtém os 10 primeiros serviços publicados
#     serializer_class = ServicoSerializer

class ServicoViewSet(generics.ListAPIView):
    queryset = Servico.objects.filter(ativo=True)[:10]
    serializer_class = ServicoSerializer

    # def get_queryset(self):
    #     """Permitir filtros por categoria, cidade e faixa de preço"""
    #     queryset = super().get_queryset()
    #     categoria_id = self.request.query_params.get('categoria_id')
    #     cidade_id = self.request.query_params.get('cidade_id')
    #     preco_minimo = self.request.query_params.get('preco_minimo')
    #     preco_maximo = self.request.query_params.get('preco_maximo')

    #     if categoria_id:
    #         queryset = queryset.filter(categoria__id=categoria_id)
    #     if cidade_id:
    #         queryset = queryset.filter(cidade__id=cidade_id)
    #     if preco_minimo:
    #         queryset = queryset.filter(preco_minimo__gte=preco_minimo)
    #     if preco_maximo:
    #         queryset = queryset.filter(preco_maximo__lte=preco_maximo)

    #     return queryset

# O que o CDU-001 requer:
# Fluxo completo com múltiplas etapas:
# 1 - Formulário de informações básicas (cidade, datas, pessoas, preço)
# 2 - Seleção de hospedagem + raio de exploração
# 3 - Escolha de transporte (com validações específicas)
# 4 - Preferências de lazer (mínimo 5 opções)
# 5 - Seleção de serviços de lazer
# 6 - Preferências de alimentação (mínimo 5 opções)
# 7 - Seleção de serviços de alimentação
# 8 - Nome e descrição do roteiro
# 9 - Persistência e feedback de sucesso

# Regras de negócio complexas (services):
# Validação de capacidade dos serviços
# Cálculo de orçamento em tempo real
# Filtros por localização e preferências
# Limitações de quantidade de serviços
# Diferentes tratamentos para tipos de transporte

# essa view servira para fazer um post de um novo roteiro
class RoteiroViewSet(viewsets.ModelViewSet):
    serializer_class = RoteiroSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if hasattr(user, 'rudiero'):
            return Roteiro.objects.filter(rudiero=user.rudiero)
        # Retorna queryset vazio se não for Rudiero
        return Roteiro.objects.none() 

    # detail = False pq n é para um item específico
    @action(detail=False, methods=['post'])
    def informacos_basicas(self, request):
        # Lógica para lidar com informações básicas do roteiro
        ...

    @action(detail=False, methods=['get'])
    def hospedagens_disponiveis(self, request):
        # Lógica para listar hospedagens disponíveis
        ...

    @action(detail=False, methods=['get'])
    def transportes_disponiveis(self, request):
        # Lógica para listar transportes disponíveis
        ...

    @action(detail=False, methods=['post'])
    def calcular_orcamento_parcial(self, request):
        # Lógica para calcular orçamento parcial
        ...
    @action(detail=False, methods=['get'])
    def servicos_disponiveis(self, request):
        """Filtrar serviços por categoria e critérios usando o service"""
        dados_filtro = {
            "viajantes": request.query_params.get("viajantes", 1),
            "cidade": request.query_params.get("cidade")
        }
        
        try:
            servicos = CriarRoteiroPersonalizadoService.filtrar_servicos(dados_filtro)
            return Response(servicos, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

    def create(self, request):
        """Criar roteiro usando o service com validações completas"""
        try:
            roteiro = CriarRoteiroPersonalizadoService.validar_dados(request.data)
            if hasattr(request.user, 'rudiero'):
                roteiro.rudiero = request.user.rudiero
            roteiro.save()
            serializer = self.get_serializer(roteiro)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        except ValidationError as e:
            return Response({"errors": e.message_dict}, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
        