from django.views import View
from django.shortcuts import render, redirect
from django.http import HttpRequest, HttpResponse
from django.core.exceptions import ValidationError
from rudia.services.auto_cadastro_rudiero import AutoCadastroRudiero

class CadastroRudieroView(View):
    def get(self, request: HttpRequest) -> HttpResponse:
        return render(request, "rudia/cadastro_rudiero.html")

    def post(self, request: HttpRequest) -> HttpResponse:
        data = {
            "username": request.POST.get("username", ""),
            "nome": request.POST.get("nome", ""),
            "email": request.POST.get("email", ""),
            "senha": request.POST.get("senha", ""),
            "confirma_senha": request.POST.get("confirma_senha", ""),
        }

        try:
            AutoCadastroRudiero.validar_dados(
                username=data["username"],
                nome=data["nome"],
                email=data["email"],
                senha=data["senha"],
                confirma_senha=data["confirma_senha"],
            )    

            return redirect("rudia:login")
        except ValidationError as dict_errors:
            errors = dict_errors.message_dict
            return render(request, "rudia/cadastro_rudiero.html", {"errors": errors, "data": data})



def index(request):
    return render(request, 'rudia/index.html')

def login(request):
    return render(request, 'rudia/login.html')

def cadastroParceiro(request):
    return render(request, 'rudia/cadastro_parceiro.html')

def cadastroEmpresa(request):
    return render(request, 'rudia/cadastro_empresa.html')