from rudia.validacoes_modelos.operacoes_gerais import OperacoesValidacao
from django.db import models
from typing import Optional, Tuple
import re

class ValidacaoEndereco:
    @staticmethod
    def validar_cep(cep:str, errors:dict) -> str:
        '''
        Validações de CEP
        1. CEP é obrigatório
        2. CEP deve conter exatamente 8 dígitos
        '''
        if not cep or not cep.strip():
            OperacoesValidacao.adicionar_mensagens_erros('cep', "O campo CEP é obrigatório.", errors)
        elif not re.fullmatch(r'^\d{8}$', cep):
            OperacoesValidacao.adicionar_mensagens_erros('cep', "O CEP deve conter exatamente 8 dígitos.", errors)
        
        return cep.strip()
    
    @staticmethod
    def validar_logradouro(logradouro:str, numero:str, errors:dict, id_update: Optional[int] = None) -> Tuple[str,str]:
        ''' Importações Necessárias para Validar Logradouro '''
        from rudia.models import Endereco

        '''
        Validações de Logradouro
        1. Logradouro é obrigatório
        2. Dois Endereços não podem ter o mesmo par de logradouro e número
        3. Logradouro deve conter apenas letras e números; espaços, pontos, hífens únicos e sem espaços no inicio e no fim.
        4. Logradouro deve conter pelo menos 10 caracteres
        5. Logradouro deve conter no máximo 255 caracteres
        '''
        numero = ValidacaoEndereco.validar_numero(numero, errors)

        if not logradouro or not logradouro.strip():
            OperacoesValidacao.adicionar_mensagens_erros('logradouro', "O campo Logradouro é obrigatório.", errors)
            return logradouro, numero
        if OperacoesValidacao.validar_unicidade({"logradouro": logradouro, "numero": numero}, Endereco, id_update):
            OperacoesValidacao.adicionar_mensagens_erros('logradouro', "Já existi um endereço com esse par de logradouro e número")
            return logradouro, numero
        
        if not OperacoesValidacao.contem_apenas_lephn(logradouro):
            OperacoesValidacao.adicionar_mensagens_erros('logradouro', "O logradouro contém caracteres inválidos. Permitidos: letras e números; espaços, pontos, hífens únicos e sem espaços no inicio e no fim.", errors)
        if len(logradouro) < 10:
            OperacoesValidacao.adicionar_mensagens_erros('logradouro', "O logradouro deve conter pelo menos 10 caracteres.", errors)
        if len(logradouro) > 255:
            OperacoesValidacao.adicionar_mensagens_erros('logradouro', "O logradouro deve conter no máximo 255 caracteres.", errors)
        
        return logradouro.strip(), numero
    
    @staticmethod
    def validar_numero(numero:str, errors:dict) -> str:
        '''
        Validações do Número do Endereço
        1. Número é obrigatório
        2. Número pode ser "S/N" (sem número)
        3. Caso contrário, Número deve conter pelo menos um número e apenas letras, números, hífens e barras
        4. Número deve ter pelo menos 1 caracteres
        5. Número deve ter no máximo 10 caracteres
        '''
        if not numero or not numero.strip():
            OperacoesValidacao.adicionar_mensagens_erros('numero', "O campo Número é obrigatório.", errors)
            return numero
        
        numero_normalizado = numero.strip().upper()

        if numero_normalizado == "S/N":
            return numero_normalizado
        
        if not re.fullmatch(r'[A-Za-z0-9\-/]+', numero):
            OperacoesValidacao.adicionar_mensagens_erros('numero', "O número deve conter apenas letras, números, hífens e barras ou ser 'S/N'.", errors)
        elif not re.search(r'\d', numero):
            OperacoesValidacao.adicionar_mensagens_erros('numero', "O número deve conter pelo menos um dígito, a menos que seja 'S/N'.", errors)
        if len(numero) < 1:
            OperacoesValidacao.adicionar_mensagens_erros('numero', "O número deve conter pelo menos 1 caracteres.", errors)
        if len(numero) > 10:
            OperacoesValidacao.adicionar_mensagens_erros('numero', "O número deve conter no máximo 10 caracteres.", errors)
        
        return numero_normalizado
    
    @staticmethod
    def validar_complemento(complemento:str, errors:dict) -> str:
        '''
        Validações do Complemento do Endereço
        1. Complemento deve conter apenas letras e números; espaços, pontos, hífens únicos e sem espaços no inicio e no fim.
        2. Complemento deve conter pelo menos 5 caracteres
        3. Complemento deve conter no máximo 50 caracteres
        '''
        if complemento and complemento.strip():
            if not OperacoesValidacao.contem_apenas_lephn:
                OperacoesValidacao.adicionar_mensagens_erros('complemento', "O complemento contém caracteres inválidos. Permitidos: letras e números; espaços, pontos, hífens únicos e sem espaços no inicio e no fim.", errors)
            if len(complemento) < 5:
                OperacoesValidacao.adicionar_mensagens_erros('complemento', "O complemento deve conter pelo menos 5 caracteres.", errors)
            if len(complemento) > 50:
                OperacoesValidacao.adicionar_mensagens_erros('complemento', "O complemento deve conter no máximo 50 caracteres.", errors)
        
        return complemento.strip() if complemento else ""
    
    @staticmethod
    def validar_endereco(endereco: models.Model, errors:dict) -> None:
        ''' Importações Necessárias para Validar Endereço '''
        from rudia.models import Endereco
    
        '''
        Validações da Chave Estrangeira Endereço
        1. Endereço é obrigatório
        2. Endereço deve existir
        '''
        
        OperacoesValidacao.validar_foreign_key("endereco", endereco, "Endereço", Endereco, errors)
