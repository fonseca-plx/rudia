from django.core.exceptions import ValidationError
from django.db import models
from typing import Optional
from typing import Pattern
import re

class OperacoesValidacao:
    @staticmethod
    def adicionar_mensagens_erros(key:str, mensagem:str, errors:dict) -> None:
        if key not in errors:
            errors[key] = []
        errors[key].append(mensagem)

    @staticmethod
    def adicionar_erros_de_validation_error(validation_error: ValidationError, errors: dict) -> None:
        for key, mensagens in validation_error.message_dict.items():
            for mensagem in mensagens:
                OperacoesValidacao.adicionar_mensagens_erros(key, mensagem, errors)

    ''' Validação para evitar texto que contem apenas Letras, Espaços Únicos e Sem Espaços no Começo e Fim'''
    @staticmethod
    def contem_apenas_letras_e_espacos(texto:str) -> bool:
        return bool(re.fullmatch(r"[A-Za-zÀ-ÖØ-öø-ÿ]+(?: [A-Za-zÀ-ÖØ-öø-ÿ]+)*", texto))
                            
    ''' Validações para evitar textos com contem apenas Letras, Números e Espaços, Pontos, Hífens Únicos e Sem Espaços no Começo e Fim'''
    '''MELHORAR ESSE REGEX PARA ACEITAR VIRGULA'''
    @staticmethod
    def contem_apenas_lephn(texto:str) -> bool:
        # Verifica caracteres permitidos (letras, números, espaços, ponto, hífen)
        if not re.fullmatch(r"[A-Za-zÀ-ÖØ-öø-ÿ0-9\s.\-]+", texto):
            return False

        # Bloqueia repetições indesejadas de hífen ou ponto
        if re.search(r"\.\.|--", texto):
            return False

        # Bloqueia espaços no início ou fim
        if texto != texto.strip():
            return False

        return True
    
    @staticmethod
    def regex_estado(atributo:str) -> Pattern[str]:
        ''' Validações para Nome e Sigla do Estado '''
        if atributo == "nome_estado":
            return re.compile(
                r'^(Acre|Alagoas|Amapá|Amazonas|Bahia|Ceará|Distrito Federal|Espírito Santo|Goiás|Maranhão|Mato Grosso|Mato Grosso do Sul|Minas Gerais|Pará|Paraíba|Paraná|Pernambuco|Piauí|Rio de Janeiro|Rio Grande do Norte|Rio Grande do Sul|Rondônia|Roraima|Santa Catarina|São Paulo|Sergipe|Tocantins)$'
            )
        elif atributo == "sigla_estado":
            return re.compile(
                r'^(AC|AL|AP|AM|BA|CE|DF|ES|GO|MA|MT|MS|MG|PA|PB|PR|PE|PI|RJ|RN|RS|RO|RR|SC|SP|SE|TO)$'
            )
        
        return re.compile(r'^$')
    
    @staticmethod
    def dicionario_par_nome_sigla_estado() -> dict:
        ''' Dicionario para Validação do Par Nome/Sigla do Estado '''
        return {
            "AC": "Acre",
            "AL": "Alagoas",
            "AP": "Amapá",
            "AM": "Amazonas",
            "BA": "Bahia",
            "CE": "Ceará",
            "DF": "Distrito Federal",
            "ES": "Espírito Santo",
            "GO": "Goiás",
            "MA": "Maranhão",
            "MT": "Mato Grosso",
            "MS": "Mato Grosso do Sul",
            "MG": "Minas Gerais",
            "PA": "Pará",
            "PB": "Paraíba",
            "PR": "Paraná",
            "PE": "Pernambuco",
            "PI": "Piauí",
            "RJ": "Rio de Janeiro",
            "RN": "Rio Grande do Norte",
            "RS": "Rio Grande do Sul",
            "RO": "Rondônia",
            "RR": "Roraima",
            "SC": "Santa Catarina",
            "SP": "São Paulo",
            "SE": "Sergipe",
            "TO": "Tocantins"
        }
    
    @staticmethod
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
                OperacoesValidacao.adicionar_mensagens_erros(key, f"O campo {campo_nome} é obrigatório.", errors)
            elif not hasattr(campo_valor, 'id') or not modelo.objects.filter(pk=campo_valor.id).exists():
                erro_nao_encontrado = False
                OperacoesValidacao.adicionar_mensagens_erros(key, f"O(A) {campo_nome.lower()} especificado(a) não existe.", errors)
        
        return erro_nao_encontrado
