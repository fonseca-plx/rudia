from django.core.exceptions import ValidationError
from django.shortcuts import render, redirect, get_object_or_404
from django.http import HttpRequest, HttpResponse
from django.views import View
from .models import Parceiro, Servico, Administrador
from rudia.services.analisar_proposta_parceria import AnalisarPropostaParceriaService

class AnalisarPropostaParceriaView(View):
    """
    TODO LIST
    - verificar se o Usuário acessando é Administrador
    """

    def get(self, request, id_usuario):
    # renderiza proposta de parceria e servico vinculado ao parceiro
        parceiro = AnalisarPropostaParceriaService.buscar_parceiro_por_id(id_usuario)
        servico = AnalisarPropostaParceriaService.buscar_servico_por_parceiro(parceiro)
        contexto = {"parceiro": parceiro, "servico": servico}
        return render(request, "rudia/analisar_proposta_parceria.html", contexto)

    def post(self, request, id_usuario):
    # envia análise da proposta de parceria e serviço vinculado
        parceiro = AnalisarPropostaParceriaService.buscar_parceiro_por_id(id_usuario)
        servico = AnalisarPropostaParceriaService.buscar_servico_por_parceiro(parceiro)
        status = request.POST.get('status_parceria')
        observacao_status = request.POST.get('observacao_status_parceria', '').strip()
        # ambas as variáveis serão a mesma para Parceiro e Servico

        try:
            AnalisarPropostaParceriaService.processar_analise(
                parceiro=parceiro,
                servico=servico,
                status=status,
                observacao_status=observacao_status
            )
        
        except ValidationError as dict_errors:
            errors = dict_errors.message_dict
            return render(request, 'rudia/analisar_proposta_parceria.html', {
                'parceiro': parceiro,
                'servico': servico,
                'errors': errors
            })
        
        return redirect("rudia:perfil_administrador") # TODO: resolver o caminho do redirect (perfil do administrador)


def index(request):
    return render(request, 'rudia/index.html')

def login(request):
    return render(request, 'rudia/login.html')

def cadastroParceiro(request):
    return render(request, 'rudia/cadastro_parceiro.html')

def cadastroEmpresa(request):
    return render(request, 'rudia/cadastro_empresa.html')