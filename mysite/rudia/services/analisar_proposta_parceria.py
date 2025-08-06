from django.core.exceptions import ValidationError
from django.db.models import QuerySet
from django.db import transaction
from django.shortcuts import redirect, get_object_or_404
from rudia.validacoes_modelos.operacoes_gerais import OperacoesValidacao
from rudia.models import Parceiro, Servico, Administrador

class AnalisarPropostaParceriaService():

    @staticmethod
    def validar_status(status: str, errors: dict) -> None:
    # Permite que apenas valores do enumerate sejam submetidos para 'status'
        status_valido = [choice[0] for choice in Parceiro._meta.get_field('status_parceria').choices]
        if status not in status_valido:
             OperacoesValidacao.adicionar_mensagens_erros('status_parceria_servico', "Os status válidos são 'reprovado' e 'aprovado'", errors)
    
    @staticmethod
    def validar_observacao_status(observacao_status:str, errors: dict) -> None:
    # Verifica os caracteres permitidos, repetições e espaçamentos
        if not OperacoesValidacao.contem_apenas_lephn(observacao_status):
            OperacoesValidacao.adicionar_mensagens_erros('observacao_status', "O formato do texto é inválido. Por favor, use apenas Letras, Números, Espaços, Pontos e Hífens Únicos", errors)

    @staticmethod
    def buscar_parceiro_por_id(id_usuario):
    # Retorna a instância de parceiro pelo id
        return get_object_or_404(Parceiro, pk=id_usuario)
    
    @staticmethod
    def buscar_servico_por_id(id_servico):
    # Retorna a instância de serviço pelo id
        try:
           return Servico.objects.get(pk=id_servico)
        except Servico .DoesNotExist:
            return None

    @staticmethod
    def buscar_administrador_por_id(id_usuario):
    # Retorna a instância de administrador pelo id
        try:
           return Administrador.objects.get(pk=id_usuario)
        except Administrador .DoesNotExist:
            return None
        
    @staticmethod
    # Retorna a instância de servico vinculada ao parceiro
    def buscar_servico_por_parceiro(parceiro: Parceiro) -> Servico:
        servico = parceiro.servicos.first()
        if not servico:
            raise ValidationError({
                'servico': "Serviço vinculado não encontrado."
            })
        return servico

    @staticmethod
    def validar_acesso_administrador(id_usuario: int, request) -> None:
    # verifica se o usuário requisitando é um administrador
        if not AnalisarPropostaParceriaService.buscar_administrador_por_id(id_usuario):
            errors = {}
            OperacoesValidacao.adicionar_mensagens_erros('id_usuario', "Você não tem permissão para acessar esta página.", errors)
            raise ValidationError(errors)
        
    @staticmethod
    def listar_novas_parcerias():
    # lista os parceiros com status 'em análise'
        return Parceiro.objects.filter(status_parceria='Em Análise').order_by('usuario__username')

    @staticmethod
    def processar_analise(
    # processa as validações de status e observação de status ao enviar a análise de proposta de parceria
        parceiro: Parceiro,
        servico: Servico,
        status: str,
        observacao_status: str
    ) -> None:
        errors = {}

        AnalisarPropostaParceriaService.validar_status(status, errors)
        AnalisarPropostaParceriaService.validar_observacao_status(observacao_status, errors)

        if errors:
            raise ValidationError(errors)

        with transaction.atomic():
            # Atualiza parceiro
            parceiro.status_parceria = status
            parceiro.observacao_status_parceria = observacao_status
            parceiro.full_clean()
            parceiro.save()

            # Atualiza serviço
            servico.status_servico = status
            servico.observacao_status_servico = observacao_status
            servico.full_clean()
            servico.save()