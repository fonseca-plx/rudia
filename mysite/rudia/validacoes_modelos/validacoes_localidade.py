from rudia.validacoes_modelos.operacoes_gerais import OperacoesValidacao
from django.db import models
import re

class ValidacaoLocalidade:
    @staticmethod
    def validar_nome_localidade(nome_localidade:str, errors:dict) -> None:
        '''
        Validações de Nome da Localidade
        1. Nome da localidade é obrigatório
        2. Nome da localidade deve conter apenas letras, espaços, pontos, hífens e números
        3. Nome da localidade deve conter pelo menos 10 caracteres
        4. Nome da localidade deve conter no máximo 100 caracteres
        '''
        if not nome_localidade:
            OperacoesValidacao.adicionar_mensagens_erros('nome_localidade', "O campo 'nome' é obrigatório.", errors)
        else:
            if not OperacoesValidacao.contem_apenas_lephn(nome_localidade):
                OperacoesValidacao.adicionar_mensagens_erros('nome_localidade', "O nome da localidade deve conter apenas letras, espaços, pontos, hífens e números.", errors)
            if len(nome_localidade) < 10:
                OperacoesValidacao.adicionar_mensagens_erros('nome_localidade', "O nome da localidade deve conter pelo menos 10 caracteres.", errors)
            if len(nome_localidade) > 100:
                OperacoesValidacao.adicionar_mensagens_erros('nome_localidade', "O nome da localidade deve conter no máximo 100 caracteres.", errors)
    
    @staticmethod
    def validar_descricao_localidade(descricao_localidade:str, errors:dict) -> None:
        '''
        Validações de Descrição da Localidade
        1. Descrição da localidade é obrigatória
        2. Descrição da localidade deve conter pelo menos 20 caracteres
        3. Descrição da localidade deve conter no máximo 500 caracteres
        '''
        if not descricao_localidade:
            OperacoesValidacao.adicionar_mensagens_erros('descricao_localidade', "O campo 'descrição' é obrigatório.", errors)
        else:
            if len(descricao_localidade) < 20:
                OperacoesValidacao.adicionar_mensagens_erros('descricao_localidade', "A descrição da localidade deve conter pelo menos 20 caracteres.", errors)
            if len(descricao_localidade) > 500:
                OperacoesValidacao.adicionar_mensagens_erros('descricao_localidade', "A descrição da localidade deve conter no máximo 500 caracteres.", errors)
    
    @staticmethod
    def validar_cidade(cidade: type[models.Model], errors:dict) -> None:
        ''' Importações Necessárias para Validar Cidade '''
        from rudia.models import Cidade

        '''
        Validações da Chave Estrangeira Cidade
        1. Cidade é obrigatório
        2. Cidade deve existir
        '''
        OperacoesValidacao.validar_foreign_key("cidade", cidade, "cidade", Cidade, errors)



class ValidacaoImagemLocalidade:
    @staticmethod
    def validar_imagem_localidade(imagem_localidade, errors:dict) -> None:
        '''
        Validações de Imagem da Localidade
        1. Imagem da localidade é obrigatória
        2. Imagem da localidade deve ser uma imagem válida (jpg, jpeg, png)
        3. Tamanho máximo da imagem da localidade é 5MB
        '''
        if not imagem_localidade:
            OperacoesValidacao.adicionar_mensagens_erros('imagem_localidade', "O campo 'imagem da localidade' é obrigatório.", errors)
        else:
            if not re.search(r'.*\.(jpg|jpeg|png)$', imagem_localidade.name):
                OperacoesValidacao.adicionar_mensagens_erros('imagem_localidade', "A imagem da localidade deve ser uma imagem válida (jpg, jpeg, png).", errors)
            if imagem_localidade.size > 5 * 1024 * 1024:
                OperacoesValidacao.adicionar_mensagens_erros('imagem_localidade', "O tamanho máximo da imagem da localidade é 5MB.", errors)
    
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
