from django.urls import path
from .views import CidadeView

app_name = 'localizacao'

urlpatterns = [
    path('cidades/', CidadeView.as_view(), name='cidade-lista'),
]
