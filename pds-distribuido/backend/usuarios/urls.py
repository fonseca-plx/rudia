from django.urls import path
from .views import (
    RudieroRegistroView,
    ParceiroRegistroView,
    UsuarioRegistroView,
)

app_name = 'usuarios'

urlpatterns = [
    path('rudieros/registro/', RudieroRegistroView.as_view(), name='rudiero-registro'),
    path('parceiros/registro/', ParceiroRegistroView.as_view(), name='parceiro-registro'),
    path('registro/', UsuarioRegistroView.as_view(), name='usuario-registro'),
]