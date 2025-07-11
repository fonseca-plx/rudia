from .operacoes_gerais import OperacoesValidacao
from django.db import models
from decimal import Decimal

class ValidacaoRoteiro:
    @staticmethod
    def validar_nome_roteiro(nome_roteiro:str, errors:dict) -> None:
        '''
        Validações de Nome do Roteiro
        1. Nome do roteiro é obrigatório
        2. Nome do roteiro deve conter apenas letras, espaços, pontos, hífens e números
        3. Nome do roteiro deve ter pelo menos 10 caracteres
        4. Nome do roteiro deve ter no máximo 100 caracteres
        '''
        if not nome_roteiro:
            OperacoesValidacao.adicionar_mensagens_erros('nome_roteiro', "O campo 'nome' é obrigatório.", errors)
        else:
            if not OperacoesValidacao.contem_apenas_lephn(nome_roteiro):
                OperacoesValidacao.adicionar_mensagens_erros('nome_roteiro', "O nome do roteiro deve conter apenas letras, espaços, pontos, hífens e números.", errors)
            if len(nome_roteiro) < 10:
                OperacoesValidacao.adicionar_mensagens_erros('nome_roteiro', "O nome do roteiro deve conter pelo menos 10 caracteres.", errors)
            if len(nome_roteiro) > 100:
                OperacoesValidacao.adicionar_mensagens_erros('nome_roteiro', "O nome do roteiro deve conter no máximo 100 caracteres.", errors)

    @staticmethod
    def validar_descricao_roteiro(descricao_roteiro:str, errors:dict) -> None:
        '''
        Validações de Descrição do Roteiro
        1. Descrição do roteiro é obrigatória
        2. Descrição do roteiro deve conter pelo menos 20 caracteres
        3. Descrição do roteiro deve conter no máximo 500 caracteres
        '''
        if not descricao_roteiro:
            OperacoesValidacao.adicionar_mensagens_erros('descricao_roteiro', "O campo 'descrição' é obrigatório.", errors)
        else:
            if len(descricao_roteiro) < 20:
                OperacoesValidacao.adicionar_mensagens_erros('descricao_roteiro', "A descrição do roteiro deve conter pelo menos 20 caracteres.", errors)
            if len(descricao_roteiro) > 500:
                OperacoesValidacao.adicionar_mensagens_erros('descricao_roteiro', "A descrição do roteiro deve conter no máximo 500 caracteres.", errors)
    
    @staticmethod
    def validar_orcamento_roteiro(orcamento_roteiro:Decimal, errors:dict) -> None:
        '''
        Validações de Orçamento do Roteiro
        1. Orçamento do roteiro é obrigatório
        2. Orçamento do roteiro deve ser um número positivo maior que zero
        '''
        if orcamento_roteiro is None:
            OperacoesValidacao.adicionar_mensagens_erros('orcamento', "O campo 'orçamento' é obrigatório.", errors)
        elif orcamento_roteiro <= 0:
            OperacoesValidacao.adicionar_mensagens_erros('orcamento', "O orçamento deve ser um valor maior que zero.", errors)
    
    def validar_quantidade_pessoas(quantidade_pessoas:int, errors:dict) -> None:
        '''
        Validações de Quantidade de Pessoas do Roteiro
        1. Quantidade de pessoas é obrigatória
        2. Quantidade de pessoas deve ser um número inteiro positivo
        '''
        if quantidade_pessoas is None:
            OperacoesValidacao.adicionar_mensagens_erros('quantidade_pessoas', "O campo 'quantidade de pessoas' é obrigatório.", errors)
        elif not isinstance(quantidade_pessoas, int) or quantidade_pessoas <= 0:
            OperacoesValidacao.adicionar_mensagens_erros('quantidade_pessoas', "A quantidade de pessoas deve ser um número inteiro positivo.", errors)
    
    @staticmethod
    def validar_quantidade_dias(quantidade_dias:int, errors:dict) -> None:
        '''
        Validações de Quantidade de Dias do Roteiro
        1. Quantidade de dias é obrigatória
        2. Quantidade de dias deve ser um número inteiro positivo
        '''
        if quantidade_dias is None:
            OperacoesValidacao.adicionar_mensagens_erros('quantidade_dias', "O campo 'quantidade de dias' é obrigatório.", errors)
        elif not isinstance(quantidade_dias, int) or quantidade_dias <= 0:
            OperacoesValidacao.adicionar_mensagens_erros('quantidade_dias', "A quantidade de dias deve ser um número inteiro positivo.", errors)
    
    @staticmethod
    def validar_rudiero(rudiero: type[models.Model], errors:dict) -> None:
        ''' Importações Necessárias para Validar Rudiero '''
        from rudia.models import Rudiero

        '''
        Validações da Chave Estrangeira Rudiero
        1. Rudiero é obrigatório
        2. Rudiero deve existir
        '''
        OperacoesValidacao.validar_foreign_key("rudiero", rudiero, "rudiero", Rudiero, errors)
    
    @staticmethod
    def validar_localidade(localidade: type[models.Model], errors:dict) -> None:
        ''' Importações Necessárias para Validar Localidade '''
        from rudia.models import Localidade

        '''
        Validações da Chave Estrangeira Localidade
        1. Localidade é obrigatória
        2. Localidade deve existir
        '''
        OperacoesValidacao.validar_foreign_key("localidade", localidade, "localidade", Localidade, errors)
