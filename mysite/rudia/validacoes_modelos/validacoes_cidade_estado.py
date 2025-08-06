from rudia.validacoes_modelos.operacoes_gerais import OperacoesValidacao
from django.db import models
from typing import Optional, Tuple

class ValidacaoCidade:
    @staticmethod
    def validar_nome_cidade(nome_cidade:str, estado: models.Model, errors:dict, id_update: Optional[int] = None) -> str:
        ''' Importações Necessárias para Validar Nome da Cidade '''
        from rudia.models import Cidade

        '''
        Validações de Cidade
        1. Nome da cidade é obrigatório
        2. Não pode existir duas cidades com o mesmo nome vinculadas ao mesmo Estado
        3. Nome da cidade deve conter apenas letras e números; espaços, pontos, hífens únicos e sem espaços no inicio e no fim.
        4. Nome da cidade deve conter pelo menos 2 caracteres
        5. Nome da cidade deve conter no máximo 50 caracteres
        '''
        ValidacaoEstado.validar_estado(estado, errors)
        if not nome_cidade or not nome_cidade.strip():
            OperacoesValidacao.adicionar_mensagens_erros('nome_cidade', "O campo Nome é obrigatório.", errors)
            return nome_cidade
        if OperacoesValidacao.validar_unicidade({"nome_cidade": nome_cidade, "estado": estado}, Cidade, id_update):
            OperacoesValidacao.adicionar_mensagens_erros('nome_cidade', "Já existe uma cidade com esse nome vinculada a esse Estado.", errors)
            return nome_cidade
        
        if not OperacoesValidacao.contem_apenas_lephn(nome_cidade):
            OperacoesValidacao.adicionar_mensagens_erros('nome_cidade', "O nome da cidade contém caracteres inválidos. Permitidos: letras e números; espaços, pontos, hífens únicos e sem espaços no inicio e no fim.", errors)
        if len(nome_cidade) < 2:
            OperacoesValidacao.adicionar_mensagens_erros('nome_cidade', "O nome da cidade deve conter pelo menos 2 caracteres.", errors)
        if len(nome_cidade) > 50:
            OperacoesValidacao.adicionar_mensagens_erros('nome_cidade', "O nome da cidade deve conter no máximo 50 caracteres.", errors)
        
        return nome_cidade.strip()

    @staticmethod
    def validar_cidade(cidade: models.Model, errors:dict) -> None:
        ''' Importações Necessárias para Validar Cidade '''
        from rudia.models import Cidade

        '''
        Validações da Chave Estrangeira Cidade
        1. Cidade é obrigatório
        2. Cidade deve existir
        '''
        
        OperacoesValidacao.validar_foreign_key("cidade", cidade, "Cidade", Cidade, errors)

class ValidacaoEstado:
    @staticmethod
    def validar_nome_estado(nome_estado:str, errors:dict, id_update: Optional[int] = None) -> str:
        ''' Importações Necessárias para Validar Nome do Estado '''
        from rudia.models import Estado

        '''
        Validações da Nome do Estado
        1. Nome do Estado é obrigatória
        2. Nome do Estado é único
        3. Nome do Estado deve ser um nome válido
        '''
        if not nome_estado or not nome_estado.strip():
            OperacoesValidacao.adicionar_mensagens_erros('nome_estado', "O campo Nome do Estado é obrigatório.", errors)
            return nome_estado
        if OperacoesValidacao.validar_unicidade({"nome_estado": nome_estado}, Estado, id_update):
            OperacoesValidacao.adicionar_mensagens_erros('nome_estado', "Já existe um Estado com esse nome.", errors)
            return nome_estado
        if nome_estado != nome_estado.strip():
            OperacoesValidacao.adicionar_mensagens_erros('nome_estado', "O nome do Estado não pode conter espaços no início ou no fim.", errors)
            return nome_estado
        if not OperacoesValidacao.regex_estado('nome_estado').match(nome_estado):
            OperacoesValidacao.adicionar_mensagens_erros('nome_estado', "O nome do Estado deve ser corresponder a um Estado válido.", errors)
        
        return nome_estado.strip()

    @staticmethod
    def validar_sigla_estado(sigla_estado:str, errors:dict, id_update: Optional[int] = None) -> str:
        ''' Importações Necessárias para Validar Sigla do Estado '''
        from rudia.models import Estado

        '''
        Validações da Sigla do Estado
        1. Sigla do Estado é obrigatória
        2. Sigla do Estado é único
        3. Sigla do Estado deve ser uma sigla válida
        '''
        if not sigla_estado or not sigla_estado.strip():
            OperacoesValidacao.adicionar_mensagens_erros('sigla_estado', "O campo 'sigla do Estado' é obrigatório.", errors)
            return sigla_estado
        if OperacoesValidacao.validar_unicidade({"sigla_estado": sigla_estado}, Estado, id_update):
            OperacoesValidacao.adicionar_mensagens_erros('sigla_estado', "Já existe um Estado com essa sigla.", errors)
            return sigla_estado
        if sigla_estado != sigla_estado.strip():
            OperacoesValidacao.adicionar_mensagens_erros('sigla_estado', "A sigla do Estado não pode conter espaços no início ou no fim.", errors)
            return sigla_estado
        if not OperacoesValidacao.regex_estado('sigla_estado').match(sigla_estado):
            OperacoesValidacao.adicionar_mensagens_erros('sigla_estado', "A sigla do Estado deve conter exatamente 2 letras maiúsculas e corresponder a um Estado válido.", errors)
        
        return sigla_estado.strip()
    
    @staticmethod
    def validar_par_nome_sigla(nome_estado: str, sigla_estado: str, errors: dict, id_update: Optional[int] = None) -> Tuple[str, str]:
        '''
        Validações para o Par Nome/Sigla do Estado
        1. Nome do Estado válido
        2. Sigla do Estado válido
        3. Par nome/sigla do Estado válido
        '''
        nome_estado = ValidacaoEstado.validar_nome_estado(nome_estado, errors, id_update)
        sigla_estado = ValidacaoEstado.validar_sigla_estado(sigla_estado, errors, id_update)

        if 'nome_estado' not in errors and 'sigla_estado' not in errors:
            nome_valido = OperacoesValidacao.dicionario_par_nome_sigla_estado().get(sigla_estado)
            
            if nome_valido != nome_estado:
                OperacoesValidacao.adicionar_mensagens_erros('sigla_estado', f"A sigla do Estado {sigla_estado} não corresponde ao nome do Estado {nome_estado}", errors)
        
        return nome_estado, sigla_estado
    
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
