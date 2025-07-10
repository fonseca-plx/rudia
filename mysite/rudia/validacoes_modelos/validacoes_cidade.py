from rudia.validacoes_modelos.operacoes_gerais import OperacoesValidacao
import re

class ValidacaoCidade:
    @staticmethod
    def validar_nome_cidade(nome_cidade:str, errors:dict) -> None:
        '''
        Validações de Cidade
        1. Nome da cidade é obrigatório
        2. Nome da cidade deve conter apenas letras e espaços
        3. Nome da cidade deve ter pelo menos 2 caracteres
        4. Nome da cidade deve ter no máximo 50 caracteres
        '''
        if not nome_cidade:
            OperacoesValidacao.adicionar_mensagens_erros('cidade', "O campo 'cidade' é obrigatório.", errors)
        else:
            if not OperacoesValidacao.contem_apenas_letras_e_espacos(nome_cidade):
                OperacoesValidacao.adicionar_mensagens_erros('nome_cidade', "O campo 'cidade' deve conter apenas letras e espaços.", errors)
            if len(nome_cidade) < 2:
                OperacoesValidacao.adicionar_mensagens_erros('nome_cidade', "O campo 'cidade' deve ter pelo menos 2 caracteres.", errors)
            if len(nome_cidade) > 50:
                OperacoesValidacao.adicionar_mensagens_erros('nome_cidade', "O campo 'cidade' deve ter no máximo 50 caracteres.", errors)
    
    @staticmethod
    def validar_estado(estado:str, errors:dict) -> None:
        '''
        Validações de Estado
        1. Sigla do estado é obrigatória
        2. Sigla do estado deve conter exatamente 2 letras maiúsculas
        '''
        if not estado:
            OperacoesValidacao.adicionar_mensagens_erros('estado', "O campo 'estado' é obrigatório.", errors)
        else:
            if not re.match(r'^[A-Z]{2}$', estado):
                OperacoesValidacao.adicionar_mensagens_erros('estado', "O campo 'estado' deve conter exatamente 2 letras maiúsculas.", errors)
