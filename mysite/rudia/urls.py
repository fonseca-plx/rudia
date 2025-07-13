from django.conf.urls.static import static
from django.conf import settings
from django.urls import path
from . import views

app_name = "rudia"

urlpatterns = [
    path('', views.index, name="index"),
    path('login/', views.login, name='login'),
    path('cadastroParceiro/', views.CadastrarParceiroView.as_view(), name='cadastro_parceiro'),
    path('cadastroEmpresa/', views.cadastroEmpresa, name='cadastro_empresa'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
