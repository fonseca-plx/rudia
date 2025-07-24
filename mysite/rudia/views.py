from django.shortcuts import render, redirect
from django.views import View
from rudia.services.cadastrarparceiro import CadastrarParceiroService
from .models import Cidade, Estado
from django.http import HttpRequest, HttpResponse
from django.contrib.auth.forms import AuthenticationForm
from django.urls import reverse_lazy
from django.http import JsonResponse
from django.contrib.auth import login
from django.core.exceptions import ValidationError
from rudia.services.auto_cadastro_rudiero import AutoCadastroRudieroService
from typing import Tuple

''' View Responsável pelo Cadastro de Rudiero '''
class CadastroRudieroView(View):
    def get(self, request: HttpRequest, *args: Tuple, **kwargs: dict) -> HttpResponse:
        if request.user.is_authenticated:
            return redirect("rudia:index")
        return render(request, "rudia/cadastro_rudiero.html")

    def post(self, request: HttpRequest, *args: Tuple, **kwargs: dict) -> HttpResponse:
        dados_rudiero = {
            "username": request.POST.get("username", ""),
            "nome": request.POST.get("nome", ""),
            "email": request.POST.get("email", ""),
            "senha": request.POST.get("senha", ""),
            "confirma_senha": request.POST.get("confirma_senha", ""),
        }

        try:
            AutoCadastroRudieroService.validar_dados(dados_rudiero)    
            return redirect("rudia:index")
        except ValidationError as dict_errors:
            errors = dict_errors.message_dict
            return render(request, "rudia/cadastro_rudiero.html", {"errors": errors, "dados_cadastro": dados_rudiero})

''' View Responsável do Cadastro de Parceiro '''
class CadastrarParceiroView(View):
    def get(self, request):
        cidades = Cidade.objects.all()
        estados = Estado.objects.all()
        return render(request, 'rudia/cadastro_parceiro.html', {'cidades': cidades, 'estados': estados})

    def post(self, request):
        usuario_data = {
            'username': request.POST.get('username', ''),
            'password': request.POST.get('password', ''),
            'confirm_password': request.POST.get('confirm_password', ''),
            'nome': request.POST.get('nome', ''),
            'email': request.POST.get('email', ''),
            'telefone': request.POST.get('telefone', ''),
        }
        cidade_id = request.POST.get('cidade', '')

        try:
            CadastrarParceiroService.cadastrar_parceiro(usuario_data, cidade_id)
            return redirect('rudia:index')
        except ValidationError as dict_errors:
            errors = dict_errors.message_dict
            cidades = Cidade.objects.all()
            estados = Estado.objects.all()
            return render(request, 'rudia/cadastro_parceiro.html', {'errors': errors, 'cidades': cidades, 'estados': estados, 'usuario_data': usuario_data})

def index(request):
    return render(request, 'rudia/index.html', {'form': AuthenticationForm()})

def cadastroRudieiro(request):
    return render(request, 'rudia/cadastro_rudieiro.html', {'form': AuthenticationForm()})

def cadastroEmpresa(request):
    return render(request, 'rudia/cadastro_empresa.html', {'form': AuthenticationForm()})



''' Abertura de Sessão da Aplicação '''
def rudi_login_view(request):
    if request.method == 'POST':
        form = AuthenticationForm(request, data=request.POST)
        
        if form.is_valid():
            user = form.get_user()
            login(request, user)
            
            success_url = str(reverse_lazy('rudia:index')) 
            response_data = {'success': True, 'redirect_url': success_url}

            if request.headers.get('x-requested-with') == 'XMLHttpRequest':
                return JsonResponse(response_data)
            else:
                return redirect(success_url)
        else:
            json_errors = {}
            for field, errors in form.errors.items():
                if field == '__all__':
                    json_errors['non_field_errors'] = [str(error) for error in errors]
                else:
                    json_errors[field] = [str(error) for error in errors]
            
            
            if request.headers.get('x-requested-with') == 'XMLHttpRequest':
                return JsonResponse({'success': False, 'errors': json_errors})
            else:
                return render(request, 'rudia/registration/login.html', {'form': form})
    
    else:
        form = AuthenticationForm()
        return render(request, 'rudia/registration/login.html', {'form': form})