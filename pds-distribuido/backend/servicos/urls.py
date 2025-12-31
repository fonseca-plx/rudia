from django.urls import path
from .views import ServicoListView, ServicoCategoriasListView

app_name = 'servicos'

urlpatterns = [
    path('', ServicoListView.as_view(), name='servico-list'),
    path('categoria/<int:categoria_id>/', ServicoCategoriasListView.as_view(), name='servico-categoria-list'),
]
