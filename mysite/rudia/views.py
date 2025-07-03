from django.shortcuts import render, redirect

def index(request):
    return render(request, 'rudia/index.html')

def login(request):
    return render(request, 'rudia/login.html')

def cadastroParceiro(request):
    return render(request, 'rudia/cadastro_parceiro.html')

def cadastroEmpresa(request):
    return render(request, 'rudia/cadastro_empresa.html')