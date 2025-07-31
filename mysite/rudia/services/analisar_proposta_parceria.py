from django.core.exceptions import ValidationError
from django.db.models import QuerySet
from django.db import transaction
from django.shortcuts import get_object_or_404
from rudia.validacoes_modelos.operacoes_gerais import OperacoesValidacao
from rudia.models import Parceiro, Servico

class AnalisarPropostaParceriaService():

    # TODO: Validação de usuário (apenas administrador pode acessar)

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
    # Retorna a instância de servico vinculada ao parceiro
    def buscar_servico_por_parceiro(parceiro: Parceiro) -> Servico:
        servico = parceiro.servicos.first()
        if not servico:
            raise ValidationError({
                'servico': "Serviço vinculado não encontrado."
            })
        return servico

    @staticmethod
    def processar_analise(
        parceiro: Parceiro,
        servico: Servico,
        status: str,
        observacao_status: str
    ) -> None:
        errors = {}

        # 1) Valida submissão de 'status' do formulário
        AnalisarPropostaParceriaService.validar_status(status, errors)

        # 2) Valida submissão de 'observação status' do formulário
        AnalisarPropostaParceriaService.validar_observacao_status(observacao_status, errors)

        # 3) Se tiver erros, interrompe e devolve todos de uma vez
        if errors:
            raise ValidationError(errors)

        # 4) Salva em transação atômica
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

    '''
    -- Removido por redundância --

    @staticmethod
    def atualizar_status_parceiro(id_usuario, status, observacao_status):
    # Atualiza status e observação de status do parceiro
        parceiro = AnalisarPropostaParceriaService.buscar_parceiro_por_id(id_usuario)
        parceiro.status_parceria = status
        parceiro.observacao_status_parceria = observacao_status
        parceiro.save()
        return parceiro
    
    @staticmethod
    def atualizar_status_servico(id_usuario, status, observacao_status):
    # Atualiza status e observação de status do serviço
        parceiro = AnalisarPropostaParceriaService.buscar_parceiro_por_id(id_usuario)
        servico = parceiro.servicos.first()
        servico.status_servico = status
        servico.observacao_status_servico = observacao_status
        servico.save()
        return servico
    '''