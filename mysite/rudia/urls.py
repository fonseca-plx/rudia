from django.conf.urls.static import static
from django.conf import settings
from django.urls import path
from .views import (
    CadastroRudieroView,
    CadastrarParceiroView,
    index,
    rudi_login_view,
    cadastroEmpresa,
)
from django.contrib.auth.views import LogoutView

app_name = "rudia"

urlpatterns = [
    path('', index, name="index"),
    path('login/', rudi_login_view, name='login'),
    path('logout/', LogoutView.as_view(next_page='rudia:index'), name='logout'),
    path('cadastroRudiero/', CadastroRudieroView.as_view(), name="cadastro_rudiero"),
    path('cadastroParceiro/', CadastrarParceiroView.as_view(), name='cadastro_parceiro'),
    path('cadastroEmpresa/', cadastroEmpresa, name='cadastro_empresa'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
