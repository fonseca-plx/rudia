from django.conf.urls.static import static
from django.conf import settings
from django.urls import path
from .views import *
from . import views
from django.contrib.auth.views import LogoutView

app_name = "rudia"

urlpatterns = [
    path('', views.index, name="index"),
    path('login/', views.rudi_login_view, name='login'),
    path('logout/', LogoutView.as_view(next_page='rudia:index'), name='logout'),
    path('cadastroRudiero/', CadastroRudieroView.as_view(), name="cadastro_rudiero"),
    path('cadastroParceiro/', views.CadastrarParceiroView.as_view(), name='cadastro_parceiro'),
    path('cadastroEmpresa/', views.cadastroEmpresa, name='cadastro_empresa'),
    path('criarRoteiroPersonalizado/', views.CriarRoteiroPersonalizadoView.as_view(), name="criar_roteiro_personalizado")
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
