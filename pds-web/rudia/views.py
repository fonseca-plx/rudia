from django.shortcuts import render, redirect, get_object_or_404
from django.views import View
from .models import *
from django.http import HttpRequest, HttpResponse
from django.contrib.auth.forms import AuthenticationForm
from django.urls import reverse_lazy
from django.http import JsonResponse
from django.contrib.auth import login
from django.core.exceptions import ValidationError
from typing import Optional, Tuple
from django.contrib.auth.mixins import LoginRequiredMixin

''' Classes de Serviço '''
from .services.utilitarios import Utilitarios
from .services.auto_cadastro_rudiero import AutoCadastroRudieroService
from .services.cadastrarparceiro import CadastrarParceiroService
from .services.criar_roteiro_personalizado import CriarRoteiroPersonalizadoService
from .services.analisar_proposta_parceria import AnalisarPropostaParceriaService

class DashboardAdministradorView(LoginRequiredMixin, View):
    login_url = 'rudia:login'
    redirect_field_name = None

    def get(self, request):
        parceiros = AnalisarPropostaParceriaService.listar_novas_parcerias()
        return render(request, 'rudia/dashboard_administrador.html', {'parceiros': parceiros})

class AnalisarPropostaParceriaView(View):
    def get(self, request, id_usuario):
    # renderiza proposta de parceria e servico vinculado ao parceiro
        '''
        Desativado temporariamente devido à inexistência de usuário 'Administrador'
        try:
            AnalisarPropostaParceriaService.validar_acesso_administrador(id_usuario, request)
            
        except ValidationError as dict_errors:
            errors = dict_errors.message_dict
            return render(request, "rudia/index.html", errors)
        '''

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
        
        return redirect("rudia:index")

utilitarios = Utilitarios()

''' View Responsável pelo Cadastro de Rudiero '''
class CadastroRudieroView(View):
    def get(self, request: HttpRequest, *args: Tuple, **kwargs: dict) -> HttpResponse:
        resp = utilitarios.autenticacao_nao_logado(request)
        if resp:
            return resp
        return render(request, "rudia/cadastro_rudiero.html")

    def post(self, request: HttpRequest, *args: Tuple, **kwargs: dict) -> HttpResponse:
        resp = utilitarios.autenticacao_nao_logado(request)
        if resp:
            return resp

        dados_rudiero = {
            "username": request.POST.get("username", ""),
            "nome": request.POST.get("nome", ""),
            "email": request.POST.get("email", ""),
            "senha": request.POST.get("senha", ""),
            "confirma_senha": request.POST.get("confirma_senha", ""),
        }

        try:
            AutoCadastroRudieroService.validar_dados(dados_rudiero)    
            return render(request, "rudia/index.html")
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

class CriarRoteiroPersonalizadoView(View):
    def get(self, request: HttpRequest, *args: Tuple, **kwargs: dict) -> HttpResponse:
        resp = utilitarios.autenticacao_rudiero(request)
        if resp:
            return resp

        localidades = CriarRoteiroPersonalizadoService.obter_localidades()

        return render(request, "rudia/roteiro_personalizado.html", {"localidades": localidades})
    
    def post(self, request: HttpRequest, *args: Tuple, **kwargs: dict) -> HttpResponse:
        resp = utilitarios.autenticacao_rudiero(request)
        if resp:
            return resp
        
        localidades = CriarRoteiroPersonalizadoService.obter_localidades()
        rudiero = request.user.usuario.rudiero
        quantidade_pessoas = int(request.POST.get("quantidade_pessoas") or 0) if request.POST.get("quantidade_pessoas") else None
        quantidade_dias = int(request.POST.get("quantidade_dias") or 0) if request.POST.get("quantidade_dias") else None
        localidade = int(request.POST.get("localidade") or 0) if request.POST.get("localidade") else None
        form_submit = request.POST.get("submit")

        dados_filtro = {
            "quantidade_pessoas": quantidade_pessoas,
            "quantidade_dias": quantidade_dias,
            "localidade": localidade,
        }
        
        if form_submit == "criar":
            dados_roteiro = {
                "nome_roteiro": request.POST.get("nome_roteiro", ""),
                "descricao_roteiro": request.POST.get("descricao_roteiro", ""),
                "quantidade_pessoas": quantidade_pessoas,
                "quantidade_dias": quantidade_dias,
                "visibilidade": str(request.POST.get("visibilidade", "")).strip().lower() == "true",
                "rudiero": rudiero,
                "localidade": localidade,
                "servico_hospedagem": int(request.POST.get("servico_hospedagem") or 0) if request.POST.get("servico_hospedagem") else None,
                "servico_transporte": int(request.POST.get("servico_transporte") or 0) if request.POST.get("servico_transporte") else None,
                "servicos_alimentacao": [int(x) for x in request.POST.getlist("servico_alimentacao") if x.isdigit()],
                "servicos_lazer": [int(x) for x in request.POST.getlist("servico_lazer") if x.isdigit()],
            }
            try:
                CriarRoteiroPersonalizadoService.validar_dados(dados_roteiro)
                contexto = {"mensagem_sucesso": True}
                return render(request, "rudia/roteiro_personalizado.html", contexto)
            except ValidationError as dict_errors:
                errors = dict_errors.message_dict
                contexto = CriarRoteiroPersonalizadoService.filtrar_servicos(dados_filtro)
                return render(request, "rudia/roteiro_personalizado.html", {
                    "errors": errors, 
                    "dados_roteiro": dados_roteiro, 
                    "contexto": contexto, 
                    "etapa_2": True
                })
        
        elif form_submit == "filtrar":
            if not localidade or not quantidade_dias or not quantidade_pessoas:
                return render(request, "rudia/roteiro_personalizado.html", {
                "dados_roteiro": dados_filtro, 
                "localidades": localidades,
                "errors": {"localidade": ["Preencha os dados dos campos acima"]} 
            })
            
            contexto = CriarRoteiroPersonalizadoService.filtrar_servicos(dados_filtro)
            return render(request, "rudia/roteiro_personalizado.html", {
                "dados_roteiro": dados_filtro, 
                "contexto": contexto,
                "localidades": localidades, 
                "etapa_2": True
            })

        else:
            return render(request, "rudia/roteiro_personalizado.html", {"localidades": localidades})



def index(request):
    return render(request, 'rudia/index.html', {'form': AuthenticationForm()})

def cadastroEmpresa(request):
    return render(request, 'rudia/cadastro_empresa.html', {'form': AuthenticationForm()})


''' Abertura de Sessão da Aplicação '''
class RudiLoginView(View):
    template_name = 'rudia/registration/login.html'

    def get(self, request):
        form = AuthenticationForm()
        return render(request, self.template_name, {'form': form})

    def post(self, request):
        form = AuthenticationForm(request, data=request.POST)
        print(form.is_valid())

        if form.is_valid():
            user = form.get_user()
            print(user)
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
                return render(request, self.template_name, {'form': form})


''' Dashboard do Rudiero '''
class DashboardRudieroView(LoginRequiredMixin, View):
    login_url = '/'  # Manda para a página home se já estiver logado

    def get(self, request):
        usuario = request.user.usuario
        try:
            rudiero = usuario.rudiero
            roteiros = Roteiro.objects.filter(rudiero=rudiero).select_related('localidade', 'localidade__cidade').prefetch_related('servicos')
        except Rudiero.DoesNotExist:
            roteiros = []
        
        context = {
            'usuario': usuario,
            'roteiros': roteiros
        }

        return render(request, "rudia/dashboard_rudiero.html", context)
    
class VisualizarRoteiroView(LoginRequiredMixin, View):
    def get(self, request, roteiro_id: Optional[int] = None):
        if roteiro_id:
            roteiro = get_object_or_404(
                Roteiro.objects.prefetch_related('servicos__categoria'),
                id=roteiro_id,
                rudiero__usuario=request.user
            )
        else:
            roteiro = (
                Roteiro.objects
                .filter(rudiero__usuario=request.user)
                .order_by('-data_criacao')
                .prefetch_related('servicos__categoria')
                .first()
            )
            if not roteiro:
                return render(request, 'rudia/roteiro_vazio.html')

        quantidade_dias = roteiro.quantidade_dias
        categorias = ['Transporte', 'Hospedagem', 'Lazer', 'Alimentação']

        servicos_categoria = {
            categoria: list(roteiro.servicos.filter(categoria__nome_categoria__iexact=categoria))
            for categoria in categorias
        }

        servicos_por_dia = []
        for dia in range(quantidade_dias):
            dia_servicos = {}
            for categoria, servicos in servicos_categoria.items():
                dia_servicos[categoria] = servicos[dia % len(servicos)] if servicos else None
            servicos_por_dia.append(dia_servicos)

        context = {
            'roteiro': roteiro,
            'servicos_por_dia': servicos_por_dia,
            'dias': range(1, quantidade_dias + 1),
        }

        return render(request, 'rudia/visualizar_roteiro.html', context)
