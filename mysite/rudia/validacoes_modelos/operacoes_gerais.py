from django.db import models
from typing import Optional
import re

class OperacoesValidacao:
    @staticmethod
    def adicionar_mensagens_erros(key:str, message:str, errors:dict) -> None:
        if key not in errors:
            errors[key] = []
        errors[key].append(message)
    
    @staticmethod
    def contem_apenas_letras_e_espacos(texto:str) -> bool:
        return all(char.isalpha() or char == ' ' for char in texto)

    ''' Contem Apenas Letras, Espaços, Pontos, Hífens e Números '''
    @staticmethod
    def contem_apenas_lephn(texto:str) -> bool:
        return re.fullmatch(r'[A-Za-zÀ-ÖØ-öø-ÿ0-9\s\.-]+', texto)
    
    def validar_unique(key:str, valor_atributo, nome_atributo:str, modelo: type[models.Model], errors: dict,  pk_excluir: Optional[int] = None) -> bool:
        '''
        Validar Atributos Únicos (UNIQUE)
        
        key: Chave para o dicionário de erros
        valor_atributo: Valor do atributo Unique a ser validado
        nome_atributo: Nome do atributo Unique a ser validado
        modelo: Modelo do atributo Unique a ser validado
        errors: Dicionário para adicionar mensagens de erros
        pk_excluir: ID da instância para excluir da busca (UPDATE)
        '''

    def validar_unique_group() -> bool:
    
    @staticmethod
    def validar_foreign_key(key:str, campo_valor, campo_nome: str, modelo: type[models.Model], errors: dict) -> bool:
        erro_nao_encontrado = True
        if not campo_valor:
            erro_nao_encontrado = False
            OperacoesValidacao.adicionar_mensagens_erros(key, f"O campo '{campo_nome}' é obrigatório.", errors)
        elif not hasattr(campo_valor, 'id') or not modelo.objects.filter(pk=campo_valor.id).exists():
            erro_nao_encontrado = False
            OperacoesValidacao.adicionar_mensagens_erros(key, f"O {campo_nome} especificado não existe.", errors)
        
        return erro_nao_encontrado