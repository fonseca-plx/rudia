from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from django.db.models import Avg
from django.core.paginator import Paginator, EmptyPage, PageNotAnInteger
from servicos.models import Servico, Categoria
from servicos.serializers import ServicoListaSerializer


class ServicoListView(APIView):
    """
    View para listagem geral de serviços
    
    GET /api/servicos/
    GET /api/servicos/?page=2&size=20
    """
    permission_classes = [permissions.AllowAny]
    
    def get(self, request):
        """
        Lista todos os serviços ativos
        
        Query Parameters:
        - page: Número da página (padrão: 1)
        - size: Quantidade de itens por página (padrão: 10)
        """
        try:
            page = request.query_params.get('page', 1)
            size = request.query_params.get('size', 10)
            
            try:
                page = int(page)
                if page < 1:
                    page = 1
            except (ValueError, TypeError):
                page = 1
            
            try:
                size = int(size)
                if size < 1:
                    size = 10
                elif size > 100:  
                    size = 100
            except (ValueError, TypeError):
                size = 10
            
            # Buscar serviços ativos com otimizações
            queryset = Servico.objects.filter(
                ativo=True
            ).select_related(
                'categoria',
                'cidade',
                'cidade__estado',
                'parceiro'
            ).annotate(
                avaliacao_geral=Avg('avaliacoes__nota')
            ).order_by('-data_admissao')
            
            # Aplicar paginação
            paginator = Paginator(queryset, size)
            
            try:
                servicos_page = paginator.page(page)
            except PageNotAnInteger:
                servicos_page = paginator.page(1)
            except EmptyPage:
                servicos_page = paginator.page(paginator.num_pages)
            
            serializer = ServicoListaSerializer(
                servicos_page,
                many=True,
                context={'request': request}
            )
            
            response_data = {
                'paginacao': {
                    'page': servicos_page.number,
                    'size': size,
                    'total_pages': paginator.num_pages,
                    'total_items': paginator.count,
                    'has_next': servicos_page.has_next(),
                    'has_previous': servicos_page.has_previous(),
                    'next_page': servicos_page.next_page_number() if servicos_page.has_next() else None,
                    'previous_page': servicos_page.previous_page_number() if servicos_page.has_previous() else None,
                },
                'servicos': serializer.data
            }
            
            return Response(response_data, status=status.HTTP_200_OK)
            
        except Exception as e:
            return Response(
                {'error': f'Erro ao buscar serviços: {str(e)}'},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

class ServicoCategoriasListView(APIView):
    """
    View para listagem de serviços por categoria
    
    GET /api/servicos/categoria/{categoria_id}/
    GET /api/servicos/categoria/{categoria_id}/?destino=5&viajantes=4&page=1&size=10
    """
    permission_classes = [permissions.AllowAny]
    
    def get(self, request, categoria_id):
        """
        Lista serviços filtrados por categoria
        
        Path Parameters:
        - categoria_id: ID da categoria (ex: 1, 2, 3)
        
        Query Parameters:
        - destino: ID da cidade destino (opcional)
        - viajantes: Número de viajantes (filtra por capacidade_maxima >= viajantes) (opcional)
        - page: Número da página (padrão: 1)
        - size: Quantidade de itens por página (padrão: 10)
        """
        try:
            try:
                categoria_id = int(categoria_id)
            except (ValueError, TypeError):
                return Response(
                    {'error': 'O ID da categoria deve ser um número inteiro.'},
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            try:
                categoria = Categoria.objects.get(id=categoria_id)
            except Categoria.DoesNotExist:
                return Response(
                    {'error': f'Categoria com id {categoria_id} não encontrada.'},
                    status=status.HTTP_404_NOT_FOUND
                )
            
            destino = request.query_params.get('destino')
            viajantes = request.query_params.get('viajantes')
            page = request.query_params.get('page', 1)
            size = request.query_params.get('size', 10)
            
            try:
                page = int(page)
                if page < 1:
                    page = 1
            except (ValueError, TypeError):
                page = 1
            
            try:
                size = int(size)
                if size < 1:
                    size = 10
                elif size > 100:
                    size = 100
            except (ValueError, TypeError):
                size = 10
            
            # Query base: serviços ativos da categoria
            queryset = Servico.objects.filter(
                ativo=True,
                categoria_id=categoria_id
            ).select_related(
                'categoria',
                'cidade',
                'cidade__estado',
                'parceiro'
            ).annotate(
                avaliacao_geral=Avg('avaliacoes__nota')
            )
            
            if destino:
                try:
                    destino_id = int(destino)
                    queryset = queryset.filter(cidade__id=destino_id)
                except ValueError:
                    return Response(
                        {'error': 'O parâmetro "destino" deve ser um número inteiro.'},
                        status=status.HTTP_400_BAD_REQUEST
                    )
            
            if viajantes:
                try:
                    num_viajantes = int(viajantes)
                    if num_viajantes > 0:
                        queryset = queryset.filter(capacidade_maxima__gte=num_viajantes)
                except ValueError:
                    return Response(
                        {'error': 'O parâmetro "viajantes" deve ser um número inteiro positivo.'},
                        status=status.HTTP_400_BAD_REQUEST
                    )
            
            # Ordenar por avaliação e data de admissão
            queryset = queryset.order_by('-avaliacao_geral', '-data_admissao')
            
            # Verificar se existem resultados
            total_resultados = queryset.count()
            
            # Aplicar paginação
            paginator = Paginator(queryset, size)
            
            try:
                servicos_page = paginator.page(page)
            except PageNotAnInteger:
                servicos_page = paginator.page(1)
            except EmptyPage:
                servicos_page = paginator.page(paginator.num_pages if paginator.num_pages > 0 else 1)
            
            serializer = ServicoListaSerializer(
                servicos_page,
                many=True,
                context={'request': request}
            )
            
            response_data = {
                'categoria': {
                    'id': categoria.id,
                    'nome': categoria.nome
                },
                'filtros_aplicados': {
                    'destino': int(destino) if destino else None,
                    'viajantes': int(viajantes) if viajantes else None,
                },
                'paginacao': {
                    'page': servicos_page.number,
                    'size': size,
                    'total_pages': paginator.num_pages,
                    'total_items': total_resultados,
                    'has_next': servicos_page.has_next(),
                    'has_previous': servicos_page.has_previous(),
                    'next_page': servicos_page.next_page_number() if servicos_page.has_next() else None,
                    'previous_page': servicos_page.previous_page_number() if servicos_page.has_previous() else None,
                },
                'servicos': serializer.data
            }
            
            return Response(response_data, status=status.HTTP_200_OK)
            
        except Exception as e:
            return Response(
                {'error': f'Erro ao buscar serviços: {str(e)}'},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
