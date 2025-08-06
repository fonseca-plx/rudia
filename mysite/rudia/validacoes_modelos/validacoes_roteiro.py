from .operacoes_gerais import OperacoesValidacao
from django.db import models
from decimal import Decimal

class ValidacaoRoteiro:
    @staticmethod
    def validar_nome_roteiro(nome_roteiro:str, errors:dict) -> str:
        '''
        Validações de Nome do Roteiro
        1. Nome do roteiro é obrigatório
        2. Nome do roteiro deve conter apenas letras e números; espaços, pontos, hífens únicos e sem espaços no inicio e no fim.
        3. Nome do roteiro deve ter pelo menos 10 caracteres
        4. Nome do roteiro deve ter no máximo 100 caracteres
        '''
        if not nome_roteiro or not nome_roteiro.strip():
            OperacoesValidacao.adicionar_mensagens_erros('nome_roteiro', "O campo Nome é obrigatório.", errors)
            return nome_roteiro
        
        if not OperacoesValidacao.contem_apenas_lephn(nome_roteiro):
            OperacoesValidacao.adicionar_mensagens_erros('nome_roteiro', "O nome do roteiro contém caracteres inválidos. Permitidos: letras e números; espaços, pontos, hífens únicos e sem espaços no inicio e no fim.", errors)
        if len(nome_roteiro) < 10:
            OperacoesValidacao.adicionar_mensagens_erros('nome_roteiro', "O nome do roteiro deve conter pelo menos 10 caracteres.", errors)
        if len(nome_roteiro) > 100:
            OperacoesValidacao.adicionar_mensagens_erros('nome_roteiro', "O nome do roteiro deve conter no máximo 100 caracteres.", errors)
        
        return nome_roteiro.strip()

    @staticmethod
    def validar_descricao_roteiro(descricao_roteiro:str, errors:dict) -> str:
        '''
        Validações de Descrição do Roteiro
        1. Descrição do roteiro é obrigatória
        2. Descrição do roteiro deve conter apenas letras e números; espaços, pontos, hífens únicos e sem espaços no inicio e no fim.
        3. Descrição do roteiro deve conter pelo menos 20 caracteres
        4. Descrição do roteiro deve conter no máximo 500 caracteres
        '''
        if not descricao_roteiro or not descricao_roteiro.strip():
            OperacoesValidacao.adicionar_mensagens_erros('descricao_roteiro', "O campo Descrição é obrigatório.", errors)
            return descricao_roteiro
        
        if not OperacoesValidacao.contem_apenas_lephn(descricao_roteiro):
            OperacoesValidacao.adicionar_mensagens_erros('descricao_roteiro', "A descrição do roteiro contém caracteres inválidos. Permitidos: letras e números; espaços, pontos, hífens únicos e sem espaços no inicio e no fim.", errors)
        if len(descricao_roteiro) < 20:
            OperacoesValidacao.adicionar_mensagens_erros('descricao_roteiro', "A descrição do roteiro deve conter pelo menos 20 caracteres.", errors)
        if len(descricao_roteiro) > 500:
            OperacoesValidacao.adicionar_mensagens_erros('descricao_roteiro', "A descrição do roteiro deve conter no máximo 500 caracteres.", errors)
        
        return descricao_roteiro.strip()
    
    @staticmethod
    def validar_orcamento_roteiro(orcamento_roteiro:Decimal, errors:dict) -> None:
        '''
        Validações de Orçamento do Roteiro
        1. Orçamento do roteiro é obrigatório
        2. Orçamento do roteiro deve ser um número positivo maior que zero
        '''
        if orcamento_roteiro is None:
            OperacoesValidacao.adicionar_mensagens_erros('orcamento', "O campo Orçamento é obrigatório.", errors)
        elif orcamento_roteiro <= 0:
            OperacoesValidacao.adicionar_mensagens_erros('orcamento', "O orçamento deve ser um valor maior que zero.", errors)
    
    @staticmethod
    def validar_quantidade_pessoas(quantidade_pessoas:int, errors:dict) -> None:
        '''
        Validações de Quantidade de Pessoas do Roteiro
        1. Quantidade de pessoas é obrigatória
        2. Quantidade de pessoas deve ser um número inteiro
        3. Quantidade de pessoas deve ser maior que zero.
        '''
        if quantidade_pessoas is None:
            OperacoesValidacao.adicionar_mensagens_erros('quantidade_pessoas', "O campo Quantidade de Pessoas é obrigatório.", errors)
            return

        if not isinstance(quantidade_pessoas, int):
            OperacoesValidacao.adicionar_mensagens_erros('quantidade_pessoas', "A quantidade de pessoas deve ser um número inteiro.", errors)
        if quantidade_pessoas <= 0:
            OperacoesValidacao.adicionar_mensagens_erros('quantidade_pessoas', "A quantidade de pessoas deve ser maior que zero.", errors)
    
    @staticmethod
    def validar_quantidade_dias(quantidade_dias:int, errors:dict) -> None:
        '''
        Validações de Quantidade de Dias do Roteiro
        1. Quantidade de dias é obrigatória
        2. Quantidade de dias deve ser um número inteiro
        3. Quantidade de dias deve ser maior que zero.
        '''
        if quantidade_dias is None:
            OperacoesValidacao.adicionar_mensagens_erros('quantidade_dias', "O campo Quantidade de Dias é obrigatório.", errors)
            return
        
        if not isinstance(quantidade_dias, int):
            OperacoesValidacao.adicionar_mensagens_erros('quantidade_dias', "A quantidade de dias deve ser um número inteiro positivo.", errors)
        if quantidade_dias <= 0:
            OperacoesValidacao.adicionar_mensagens_erros('quantidade_dias', "A quantidade de dias deve ser maior que zero.", errors)
    
    @staticmethod
    def validar_visibilidade(visibilidade: bool, errors: dict) -> None:
        '''
        Validações de Visibilidade do Roteiro
        1. Visibilidade é obrigatória
        2. Deve ser um valor booleano (True ou False)
        '''
        if visibilidade is None:
            OperacoesValidacao.adicionar_mensagens_erros('visibilidade', "O campo Visibilidade é obrigatório.", errors)
            return
        
        if not isinstance(visibilidade, bool):
            OperacoesValidacao.adicionar_mensagens_erros('visibilidade', "A visibilidade deve ser um valor booleano (Público ou Privado).", errors)

    
    @staticmethod
    def validar_roteiro(roteiro: models.Model, errors:dict) -> None:
        ''' Importações Necessárias para Validar Roteiro '''
        from rudia.models import Roteiro

        '''
        Validações da Chave Estrangeira Roteiro
        1. Roteiro é obrigatória
        2. Roteiro deve existir
        '''
        OperacoesValidacao.validar_foreign_key("roteiro", roteiro, "Roteiro", Roteiro, errors)
