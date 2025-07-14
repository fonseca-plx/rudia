from rudia.validacoes_modelos.operacoes_gerais import OperacoesValidacao
from django.db import models
from typing import Optional

class ValidacaoCidade:
    @staticmethod
    def validar_nome_cidade(nome_cidade:str, estado: models.Model, errors:dict, id_update: Optional[int] = None) -> None:
        ''' Importações Necessárias para Validar Nome da Cidade '''
        from rudia.models import Cidade

        '''
        Validações de Cidade
        1. Nome da cidade é obrigatório
        2. Não pode existir duas cidades com o mesmo nome vinculadas ao mesmo Estado
        3. Nome da cidade deve conter apenas letras, espaços, pontos, hífens e números
        4. Nome da cidade deve conter pelo menos 2 caracteres
        5. Nome da cidade deve conter no máximo 50 caracteres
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
    def validar_estado(estado: models.Model, errors:dict) -> None:
        ''' Importações Necessárias para Validar Estado '''
        from rudia.models import Estado

        '''
        Validações da Chave Estrangeira Estado
        1. Estado é obrigatório
        2. Estado deve existir
        '''
        OperacoesValidacao.validar_foreign_key("estado", estado, "Estado", Estado, errors)

class ValidacaoEstado:
    def validar_nome_estado(nome_estado:str, errors:dict, id_update: Optional[int] = None) -> None:
        ''' Importações Necessárias para Validar Nome do Estado '''
        from rudia.models import Estado

        '''
        Validações da Nome do Estado
        1. Nome do Estado é obrigatória
        2. Nome do Estado é único
        3. Nome do Estado deve ser um nome válido
        '''
        if not nome_estado:
            OperacoesValidacao.adicionar_mensagens_erros('nome_estado', "O campo 'nome do Estado' é obrigatório.", errors)
        elif OperacoesValidacao.validar_unicidade({"nome_estado": nome_estado}, Estado, id_update):
            OperacoesValidacao.adicionar_mensagens_erros('nome_estado', "Já existe um Estado com esse nome.", errors)
        else:
            if not OperacoesValidacao.regex_estado('nome_estado').match(nome_estado):
                OperacoesValidacao.adicionar_mensagens_erros('nome_estado', "O nome do Estado deve ser corresponder a um Estado válido.", errors)

    @staticmethod
    def validar_sigla_estado(sigla_estado:str, errors:dict, id_update: Optional[int] = None) -> None:
        ''' Importações Necessárias para Validar Sigla do Estado '''
        from rudia.models import Estado

        '''
        Validações da Sigla do Estado
        1. Sigla do Estado é obrigatória
        2. Sigla do Estado é único
        3. Sigla do Estado deve ser uma sigla válida
        '''
        if not sigla_estado:
            OperacoesValidacao.adicionar_mensagens_erros('sigla_estado', "O campo 'sigla do Estado' é obrigatório.", errors)
        elif OperacoesValidacao.validar_unicidade({"sigla_estado": sigla_estado}, Estado, id_update):
            OperacoesValidacao.adicionar_mensagens_erros('sigla_estado', "Já existe um Estado com essa sigla.", errors)
        else:
            if not OperacoesValidacao.regex_estado('sigla_estado').match(sigla_estado):
                OperacoesValidacao.adicionar_mensagens_erros('sigla_estado', "A sigla do Estado deve conter exatamente 2 letras maiúsculas e corresponder a um Estado válido.", errors)
    
    @staticmethod
    def validar_par_nome_sigla(nome_estado: str, sigla_estado: str, errors: dict, id_update: Optional[int] = None):
        '''
        Validações para o Par Nome/Sigla do Estado
        1. Nome do Estado válido
        2. Sigla do Estado válido
        3. Par nome/sigla do Estado válido
        '''
        ValidacaoEstado.validar_nome_estado(nome_estado, errors, id_update)
        ValidacaoEstado.validar_sigla_estado(sigla_estado, errors, id_update)

        if not errors:
            nome_valido = OperacoesValidacao.dicionario_par_nome_sigla_estado().get(sigla_estado)
            
            if nome_valido != nome_estado:
                OperacoesValidacao.adicionar_mensagens_erros('sigla_estado', f"A sigla do Estado {sigla_estado} não corresponde ao nome do Estado {nome_estado}", errors)
