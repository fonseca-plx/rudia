from django.http import HttpResponse
from django.shortcuts import redirect
from django.core.exceptions import PermissionDenied
from rudia.models import Rudiero

''' Todos os Métodos e Classes utilizadas por toda a aplicação '''

class Utilitarios:
    def autenticacao_nao_logado(self, request) -> HttpResponse:
        if request.user.is_authenticated:
            return redirect("rudia:index")
        return None

    def autenticacao_rudiero(self, request) -> HttpResponse:
        if not request.user.is_authenticated:
            return redirect('rudia:index')
        if not Rudiero.objects.filter(usuario_id=request.user.id).exists():
            raise PermissionDenied
        return None 