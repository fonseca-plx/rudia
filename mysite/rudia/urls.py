from django.conf.urls.static import static
from django.conf import settings
from django.urls import path
from .views import (
    index,
    cadastroEmpresa,
    login,
    cadastroParceiro,
    AnalisarPropostaParceriaView
)

app_name = "rudia"

urlpatterns = [
    path('', index, name='index'),
    path('login/', login, name='login'),
    path('cadastroParceiro/', cadastroParceiro, name='cadastroParceiro'),
    path('cadastroEmpresa/', cadastroEmpresa, name='cadastroEmpresa'),
    path('analisarPropostaParceria/<int:id_usuario>/', AnalisarPropostaParceriaView.as_view(), name='analisarPropostaParceria'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
