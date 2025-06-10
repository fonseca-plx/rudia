from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name="index"),
    path('login/', views.login, name='login'),
    path('cadastroParceiro/', views.cadastroParceiro, name='cadastroParceiro'),
    path('cadastroEmpresa/', views.cadastroEmpresa, name='cadastroEmpresa'),
]
