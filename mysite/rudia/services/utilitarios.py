from django.http import HttpResponse
from django.shortcuts import redirect
from django.core.exceptions import PermissionDenied

''' Todos os Métodos e Classes utilizadas por toda a aplicação '''

class Utilitarios:
    def autenticacao_nao_logado(self, request) -> HttpResponse:
        if request.user.is_authenticated:
            return redirect("rudia:index")
        return None

    def autenticacao_rudiero(self, request) -> HttpResponse:
        if not request.user.is_authenticated:
            return redirect('rudia:login')
        if not hasattr(request.user, 'rudiero'):
            raise PermissionDenied
        return None 