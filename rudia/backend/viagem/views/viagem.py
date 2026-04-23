from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.db.models import Prefetch
from viagem.models import Viagem
from viagem.serializers.viagem_create import ViagemCreateSerializer
from viagem.serializers.viagem_detalhe import ViagemDetalheSerializer
from viagem.permissions import IsRudieroOrReadOnly
from servicos.models import Servico


class ViagemView(APIView):
    """
    View para criação de viagens
    
    POST /api/viagens/
    """
    permission_classes = [IsRudieroOrReadOnly]
    
    def post(self, request):
        """
        Cria uma nova viagem
        
        Requer autenticação como RUDIERO
        """
        serializer = ViagemCreateSerializer(
            data=request.data,
            context={'request': request}
        )
        
        if serializer.is_valid():
            try:
                viagem = serializer.save()
                
                viagem_completa = Viagem.objects.select_related(
                    'rudiero',
                    'cidade_destino',
                    'cidade_destino__estado'
                ).prefetch_related(
                    Prefetch(
                        'servicos',
                        queryset=Servico.objects.select_related(
                            'categoria',
                            'parceiro'
                        )
                    )
                ).get(id=viagem.id)
                
                response_serializer = ViagemDetalheSerializer(
                    viagem_completa,
                    context={'request': request}
                )
                
                return Response(
                    {
                        'viagem': response_serializer.data,
                        'mensagem': 'Viagem criada com sucesso!'
                    },
                    status=status.HTTP_201_CREATED
                )
                
            except Exception as e:
                return Response(
                    {'error': f'Erro ao criar viagem: {str(e)}'},
                    status=status.HTTP_500_INTERNAL_SERVER_ERROR
                )
        
        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )