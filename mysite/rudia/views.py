from django.shortcuts import render, redirect
from django.contrib.auth.views import LoginView
from django.contrib.auth.forms import AuthenticationForm
from django.urls import reverse_lazy



def index(request):
    return render(request, 'rudia/index.html', {'form': AuthenticationForm()})

def cadastroRudieiro(request):
    return render(request, 'rudia/cadastroRudieiro.html', {'form': AuthenticationForm()})

def cadastroParceiro(request):
    return render(request, 'rudia/cadastro_parceiro.html', {'form': AuthenticationForm()})

def cadastroEmpresa(request):
    return render(request, 'rudia/cadastro_empresa.html', {'form': AuthenticationForm()})


# Usuario = get_user_model()

class RudiLoginView(LoginView):
    form_class = AuthenticationForm

    def get_success_url(self):
        return reverse_lazy('index')