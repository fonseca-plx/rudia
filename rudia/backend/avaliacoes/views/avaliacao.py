from django.contrib.contenttypes.models import ContentType
from django.db.models import Avg, Count
from rest_framework import permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from avaliacoes.models import Avaliacao
from avaliacoes.serializers import AvaliacaoSerializer
from core.pagination import get_page, get_pagination_data, get_pagination_params


class AvaliacaoListView(APIView):
    """
    View para listar avaliações de um serviço ou roteiro específico
    
    GET /api/avaliacoes/?tipo=servico&objeto_id=1
    GET /api/avaliacoes/?tipo=roteiro&objeto_id=5&page=2&size=10
    """
    permission_classes = [permissions.AllowAny]

    @staticmethod
    def _validar_parametros(tipo_objeto, objeto_id):
        """
        Valida os parâmetros "tipo" e "objeto_id".

        Retorna (tipo_objeto, objeto_id, erro), onde erro é None quando os
        parâmetros são válidos ou o corpo da resposta 400 caso contrário.
        """
        if not tipo_objeto or not objeto_id:
            return tipo_objeto, objeto_id, {
                'error': 'Os parâmetros "tipo" e "objeto_id" são obrigatórios.',
                'exemplo': '/api/avaliacoes/?tipo=servico&objeto_id=1'
            }

        tipo_objeto = tipo_objeto.lower()
        if tipo_objeto not in ['servico', 'roteiro']:
            return tipo_objeto, objeto_id, {
                'error': 'O parâmetro "tipo" deve ser "servico" ou "roteiro".'
            }

        try:
            objeto_id = int(objeto_id)
        except ValueError:
            return tipo_objeto, objeto_id, {
                'error': 'O parâmetro "objeto_id" deve ser um número inteiro.'
            }

        return tipo_objeto, objeto_id, None

    def get(self, request):
        """
        Lista todas as avaliações de um serviço ou roteiro específico
        
        Query Parameters:
        - tipo: 'servico' ou 'roteiro' (obrigatório)
        - objeto_id: ID do serviço ou roteiro (obrigatório)
        - page: Número da página (padrão: 1)
        - size: Quantidade de itens por página (padrão: 5)
        """
        try:
            # Obter parâmetros da query string
            tipo_objeto = request.query_params.get('tipo')
            objeto_id = request.query_params.get('objeto_id')
            page = request.query_params.get('page', 1)
            size = request.query_params.get('size', 5)

            tipo_objeto, objeto_id, erro = self._validar_parametros(tipo_objeto, objeto_id)
            if erro:
                return Response(erro, status=status.HTTP_400_BAD_REQUEST)

            page, size = get_pagination_params(page, size)

            # Obter o ContentType do modelo
            try:
                if tipo_objeto == 'servico':
                    content_type = ContentType.objects.get(app_label='servicos', model='servico')
                else:  # roteiro
                    content_type = ContentType.objects.get(app_label='viagem', model='roteiro')
            except ContentType.DoesNotExist:
                return Response(
                    {'error': f'Tipo de objeto "{tipo_objeto}" não encontrado.'},
                    status=status.HTTP_400_BAD_REQUEST
                )

            # Verificar se o objeto existe
            model_class = content_type.model_class()
            if not model_class.objects.filter(pk=objeto_id).exists():
                return Response(
                    {
                        'error': f'{tipo_objeto.title()} com id {objeto_id} não encontrado.'
                    },
                    status=status.HTTP_404_NOT_FOUND
                )

            # Buscar avaliações
            avaliacoes_queryset = Avaliacao.objects.filter(
                content_type=content_type,
                object_id=objeto_id
            ).select_related('rudiero').order_by('-data_avaliacao')

            # Calcular estatísticas (do total, não da página)
            stats = avaliacoes_queryset.aggregate(
                media_nota=Avg('nota'),
                total_avaliacoes=Count('id')
            )

            paginator, avaliacoes_page = get_page(avaliacoes_queryset, page, size)

            # Serializar dados da página atual
            serializer = AvaliacaoSerializer(
                avaliacoes_page,
                many=True,
                context={'request': request}
            )

            # Montar resposta
            response_data = {
                'tipo_objeto': tipo_objeto,
                'objeto_id': objeto_id,
                'estatisticas': {
                    'media_nota': round(stats['media_nota'], 1) if stats['media_nota'] else 0,
                    'total_avaliacoes': stats['total_avaliacoes']
                },
                'paginacao': get_pagination_data(avaliacoes_page, size, paginator),
                'avaliacoes': serializer.data
            }

            return Response(response_data, status=status.HTTP_200_OK)

        except Exception as e:
            return Response(
                {'error': f'Erro ao buscar avaliações: {e!s}'},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
