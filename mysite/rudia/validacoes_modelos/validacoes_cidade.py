from rudia.validacoes_modelos.operacoes_gerais import OperacoesValidacao
from typing import Optional
import re

class ValidacaoCidade:
    @staticmethod
    def validar_nome_cidade(nome_cidade:str, estado:str, errors:dict, id_update: Optional[int] = None) -> None:
        from rudia.models import Cidade
        '''
        Validações de Cidade
        1. Nome da cidade é obrigatório
        2. Nome da cidade deve conter apenas letras, espaços, pontos, hífens e números
        3. Nome da cidade deve conter pelo menos 2 caracteres
        4. Nome da cidade deve conter no máximo 50 caracteres
        '''
        ValidacaoCidade.validar_estado(estado, errors)
        if not nome_cidade:
            OperacoesValidacao.adicionar_mensagens_erros('nome_cidade', "O campo 'cidade' é obrigatório.", errors)
        elif OperacoesValidacao.validar_unicidade({"nome_cidade": nome_cidade, "estado": estado}, Cidade, id_update):
            OperacoesValidacao.adicionar_mensagens_erros('nome_cidade', "Já existe uma cidade com esse nome vinculada a esse Estado.", errors)
        else:
            if not OperacoesValidacao.contem_apenas_lephn(nome_cidade):
                OperacoesValidacao.adicionar_mensagens_erros('nome_cidade', "O nome da cidade deve conter apenas letras, espaços, pontos, hífens e números.", errors)
            if len(nome_cidade) < 2:
                OperacoesValidacao.adicionar_mensagens_erros('nome_cidade', "O nome da cidade deve conter pelo menos 2 caracteres.", errors)
            if len(nome_cidade) > 50:
                OperacoesValidacao.adicionar_mensagens_erros('nome_cidade', "O nome da cidade deve conter no máximo 50 caracteres.", errors)
    
    @staticmethod
    def validar_estado(estado:str, errors:dict) -> None:
        '''
        Validações de Estado
        1. Sigla do Estado é obrigatória
        2. Sigla do Estado deve conter exatamente 2 letras maiúsculas
        '''
        if not estado:
            OperacoesValidacao.adicionar_mensagens_erros('estado', "O campo 'Estado' é obrigatório.", errors)
        else:
            if not re.match(r'^[A-Z]{2}$', estado):
                OperacoesValidacao.adicionar_mensagens_erros('estado', "O Estado deve conter exatamente 2 letras maiúsculas.", errors)
