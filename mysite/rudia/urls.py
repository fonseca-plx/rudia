from django.conf.urls.static import static
from django.conf import settings
from django.urls import path
from .views import *
from django.contrib.auth.views import LogoutView

app_name = "rudia"

urlpatterns = [
    path('', index, name='index'),
    path('analisarPropostaParceria/<int:id_usuario>/', AnalisarPropostaParceriaView.as_view(), name='analisarPropostaParceria'),
    path('login/', RudiLoginView.as_view(), name='login'),
    path('logout/', LogoutView.as_view(next_page='rudia:index'), name='logout'),
    path('cadastroRudiero/', CadastroRudieroView.as_view(), name="cadastro_rudiero"),
    path('cadastroParceiro/', CadastrarParceiroView.as_view(), name='cadastro_parceiro'),
    path('cadastroEmpresa/', cadastroEmpresa, name='cadastro_empresa'),
    path('criarRoteiroPersonalizado/', CriarRoteiroPersonalizadoView.as_view(), name="criar_roteiro_personalizado"),
    path('dashboardRudiero/', DashboardRudieroView.as_view(), name="dashboard_rudiero"),
    path('dashboardAdministrador/', DashboardAdministradorView.as_view(), name='dashboard_administrador'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
