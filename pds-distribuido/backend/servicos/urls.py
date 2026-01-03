from django.urls import path
from .views import (
    ServicoListView,
    ServicoCategoriasListView,
    ServicoDetalheView,
    ServicoAvaliacoesView
)

app_name = 'servicos'

urlpatterns = [
    path('', ServicoListView.as_view(), name='servico-list'),
    path('categoria/<int:categoria_id>/', ServicoCategoriasListView.as_view(), name='servico-categoria-list'),
    path('<int:servico_id>/', ServicoDetalheView.as_view(), name='servico-detalhe'),
    path('<int:servico_id>/avaliacoes/', ServicoAvaliacoesView.as_view(), name='servico-avaliacoes'),
]
