from rudia.validacoes_modelos.operacoes_gerais import OperacoesValidacao
from django.db import models
import os

class ValidacaoLocalidade:
    @staticmethod
    def validar_nome_localidade(nome_localidade:str, errors:dict) -> str:
        '''
        Validações de Nome da Localidade
        1. Nome da localidade é obrigatório
        2. Nome do localidade deve conter apenas letras e números; espaços, pontos, hífens únicos e sem espaços no inicio e no fim.
        3. Nome da localidade deve conter pelo menos 10 caracteres
        4. Nome da localidade deve conter no máximo 100 caracteres
        '''
        if not nome_localidade or not nome_localidade.strip():
            OperacoesValidacao.adicionar_mensagens_erros('nome_localidade', "O campo Nome é obrigatório.", errors)
            return nome_localidade
    
        if not OperacoesValidacao.contem_apenas_lephn(nome_localidade):
            OperacoesValidacao.adicionar_mensagens_erros('nome_localidade', "O nome da localidade contém caracteres inválidos. Permitidos: letras e números; espaços, pontos, hífens únicos e sem espaços no inicio e no fim.", errors)
        if len(nome_localidade) < 10:
            OperacoesValidacao.adicionar_mensagens_erros('nome_localidade', "O nome da localidade deve conter pelo menos 10 caracteres.", errors)
        if len(nome_localidade) > 100:
            OperacoesValidacao.adicionar_mensagens_erros('nome_localidade', "O nome da localidade deve conter no máximo 100 caracteres.", errors)
        
        return nome_localidade.strip()
    
    @staticmethod
    def validar_descricao_localidade(descricao_localidade:str, errors:dict) -> str:
        '''
        Validações de Descrição da Localidade
        1. Descrição da localidade é obrigatória
        2. Descrição da localidade deve conter apenas letras e números; espaços, pontos, hífens únicos e sem espaços no inicio e no fim.
        3. Descrição da localidade deve conter pelo menos 20 caracteres
        4. Descrição da localidade deve conter no máximo 500 caracteres
        '''
        if not descricao_localidade or not descricao_localidade.strip():
            OperacoesValidacao.adicionar_mensagens_erros('descricao_localidade', "O campo Descrição é obrigatório.", errors)
            return descricao_localidade

        if not OperacoesValidacao.contem_apenas_lephn(descricao_localidade):
            OperacoesValidacao.adicionar_mensagens_erros('descricao_localidade', "A descrição da localidade contém caracteres inválidos. Permitidos: letras e números; espaços, pontos, hífens únicos e sem espaços no inicio e no fim.", errors)
        if len(descricao_localidade) < 20:
            OperacoesValidacao.adicionar_mensagens_erros('descricao_localidade', "A descrição da localidade deve conter pelo menos 20 caracteres.", errors)
        if len(descricao_localidade) > 500:
            OperacoesValidacao.adicionar_mensagens_erros('descricao_localidade', "A descrição da localidade deve conter no máximo 500 caracteres.", errors)
        
        return descricao_localidade.strip()

    @staticmethod
    def validar_localidade(localidade: models.Model, errors:dict) -> None:
        ''' Importações Necessárias para Validar Localidade '''
        from rudia.models import Localidade

        '''
        Validações da Chave Estrangeira Localidade
        1. Localidade é obrigatória
        2. Localidade deve existir
        '''
        OperacoesValidacao.validar_foreign_key("localidade", localidade, "Localidade", Localidade, errors)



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
            OperacoesValidacao.adicionar_mensagens_erros('imagem_localidade', "O campo Imagem da Localidade é obrigatório.", errors)
            return

        nome, extensao = os.path.splitext(imagem_localidade.name.lower())
        extensoes_permitidas = ['.jpg', '.jpeg', '.png']

        if extensao not in extensoes_permitidas:
            OperacoesValidacao.adicionar_mensagens_erros('imagem_localidade', "A imagem da localidade deve ser uma imagem válida (jpg, jpeg, png).", errors)
        if imagem_localidade.size > 5 * 1024 * 1024:
            OperacoesValidacao.adicionar_mensagens_erros('imagem_localidade', "O tamanho máximo da imagem da localidade é 5MB.", errors)
