from django.shortcuts import render, redirect
from django.views import View
from .services.cadastrarparceiro import CadastrarParceiroService
from .models import Cidade, Estado
from django.http import HttpResponse

class CadastrarParceiroView(View):
    def get(self, request):
        cidades = Cidade.objects.all()
        estados = Estado.objects.all()
        return render(request, 'rudia/cadastro_parceiro.html', {'cidades': cidades, 'estados': estados})

    def post(self, request):
        usuario_data = {
            'username': request.POST.get('username'),
            'password': request.POST.get('password'),
            'nome': request.POST.get('nome'),
            'email': request.POST.get('email'),
            'telefone': request.POST.get('telefone'),
        }
        cidade_id = request.POST.get('cidade')
        
        parceiro = CadastrarParceiroService.cadastrar_parceiro(usuario_data, cidade_id)
        
        if parceiro:
            return redirect('rudia:index')
        else:
            return HttpResponse("Erro ao cadastrar parceiro.", status=400)

def index(request):
    return render(request, 'rudia/index.html')

def login(request):
    return render(request, 'rudia/login.html')

def cadastroEmpresa(request):
    return render(request, 'rudia/cadastro_empresa.html')