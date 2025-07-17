from django.views import View
from django.shortcuts import render, redirect
from django.http import HttpRequest, HttpResponse
from django.core.exceptions import ValidationError
from rudia.services.auto_cadastro_rudiero import AutoCadastroRudiero
from typing import Tuple

class CadastroRudieroView(View):
    def get(self, request: HttpRequest, *args: Tuple, **kwargs: dict) -> HttpResponse:
        if request.user.is_authenticated:
            return redirect("rudia:index")
        return render(request, "rudia/cadastro_rudiero.html")

    def post(self, request: HttpRequest, *args: Tuple, **kwargs: dict) -> HttpResponse:
        rudiero_data = {
            "username": request.POST.get("username", ""),
            "nome": request.POST.get("nome", ""),
            "email": request.POST.get("email", ""),
            "senha": request.POST.get("senha", ""),
            "confirma_senha": request.POST.get("confirma_senha", ""),
        }

        try:
            AutoCadastroRudiero.validar_dados(rudiero_data)    

            return redirect("rudia:login")
        except ValidationError as dict_errors:
            errors = dict_errors.message_dict
            return render(request, "rudia/cadastro_rudiero.html", {"errors": errors, "data": rudiero_data})



def index(request):
    return render(request, 'rudia/index.html')

def login(request):
    return render(request, 'rudia/login.html')

def cadastroParceiro(request):
    return render(request, 'rudia/cadastro_parceiro.html')

def cadastroEmpresa(request):
    return render(request, 'rudia/cadastro_empresa.html')