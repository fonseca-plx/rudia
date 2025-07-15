from django.conf.urls.static import static
from django.conf import settings
from django.urls import path
from .views import *
from . import views

app_name = "rudia"

urlpatterns = [
    path('', views.index, name="index"),
    path('cadastroRudiero/', CadastroRudieroView.as_view(), name="cadastro_rudiero"),
    path('login/', views.login, name='login'),
    path('cadastroParceiro/', views.cadastroParceiro, name='cadastroParceiro'),
    path('cadastroEmpresa/', views.cadastroEmpresa, name='cadastroEmpresa'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
