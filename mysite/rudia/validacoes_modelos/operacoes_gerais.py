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
    
    def validar_unicidade(filter: dict, modelo: type[models.Model], id_excluir: Optional[int] = None) -> bool:
        '''
        Validar a Unicidade de Atributos (UNIQUE e UNIQUE GROUP)
        
        filter: Dicionário contendo os valores do filtro (Nome_Atributo: Valor_Atributo)
        modelo: Modelo Django do atributo(s) a ser(em) validado(s) 
        id_excluir: ID da instância para excluir da busca (UPDATE)
        '''

        objeto = modelo.objects.filter(**filter)
        if id_excluir:
            objeto = objeto.exclude(pk=id_excluir)
        
        if objeto.exists():
            return True
        return False
    
    @staticmethod
    def validar_foreign_key(key:str, campo_valor, campo_nome: str, modelo: type[models.Model], errors: dict) -> bool:
        '''
        Validar Atributos que são Chave Estraneira (Foreign Key)
        
        key: Chave do Dicionário de Erros
        campo_valor: Valor do Atributo a ser validado
        campo_nome: Nome do Atributo a ser validado
        modelo: Modelo Django do atributo a ser validado
        errors: Dicionário para mensagens de erro
        '''

        erro_nao_encontrado = True
    
        if not isinstance(campo_valor, modelo):
            erro_nao_encontrado = False
            OperacoesValidacao.adicionar_mensagens_erros(key, f"O {campo_nome} deve ser válido.", errors)
        else:
            if not campo_valor:
                erro_nao_encontrado = False
                OperacoesValidacao.adicionar_mensagens_erros(key, f"O campo '{campo_nome}' é obrigatório.", errors)
            elif not hasattr(campo_valor, 'id') or not modelo.objects.filter(pk=campo_valor.id).exists():
                erro_nao_encontrado = False
                OperacoesValidacao.adicionar_mensagens_erros(key, f"O {campo_nome} especificado não existe.", errors)
        
        return erro_nao_encontrado
