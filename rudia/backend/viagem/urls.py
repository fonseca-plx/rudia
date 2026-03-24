from django.urls import path
from .views import ViagemView

app_name = 'viagem'

urlpatterns = [
    path('', ViagemView.as_view(), name='viagem-create'),
]