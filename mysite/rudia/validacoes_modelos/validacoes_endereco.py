from rudia.validacoes_modelos.operacoes_gerais import OperacoesValidacao
import re

class ValidacaoEndereco:
    @staticmethod
    def validar_cep(cep:str, errors:dict) -> None:
        '''
        Validações de CEP
        1. CEP é obrigatório
        2. CEP deve ter exatamente 8 dígitos
        '''
        if not cep:
            OperacoesValidacao.adicionar_mensagens_erros('cep', "O campo 'cep' é obrigatório.", errors)
        elif not re.match(r'^\d{8}$', cep):
            OperacoesValidacao.adicionar_mensagens_erros('cep', "O campo 'cep' deve conter exatamente 8 dígitos.", errors)
    
    @staticmethod
    def validar_logradouro(logradouro:str, errors:dict) -> None:
        '''
        Validações de Logradouro
        1. Logradouro é obrigatório
        2. Logradouro deve conter apenas letras, espaços, pontos, hiféns e números
        3. Logradouro deve ter pelo menos 10 caracteres
        4. Logradouro deve ter no máximo 255 caracteres
        '''
        if not logradouro:
            OperacoesValidacao.adicionar_mensagens_erros('logradouro', "O campo 'logradouro' é obrigatório.", errors)
        else:
            if not re.fullmatch(r'[A-Za-zÀ-ÖØ-öø-ÿ0-9\s\.-]+', logradouro):
                OperacoesValidacao.adicionar_mensagens_erros('logradouro', "O logradouro deve ter apenas letras, espaços, pontos, hiféns e números.", errors)
            if len(logradouro) < 10:
                OperacoesValidacao.adicionar_mensagens_erros('logradouro', "O logradouro deve ter pelo menos 10 caracteres.", errors)
            if len(logradouro) > 255:
                OperacoesValidacao.adicionar_mensagens_erros('logradouro', "O logradouro não pode ter mais de 255 caracteres.", errors)
    
    @staticmethod
    def validar_numero(numero:str, errors:dict) -> None:
        '''
        Validações do número do endereço:
        1. Número é obrigatório
        2. Número pode ser "S/N" (sem número)
        3. Caso contrário, Número deve conter pelo menos um número e apenas letras, números, hífens e barras
        4. Número deve ter pelo menos 3 caracteres
        5. Número deve ter no máximo 10 caracteres
        '''
        if not numero:
            OperacoesValidacao.adicionar_mensagens_erros('numero', "O campo 'número' é obrigatório.", errors)
        else:
            numero_normalizado = numero.strip().upper()
            if numero_normalizado == "S/N":
                return
            if not re.fullmatch(r'[A-Za-z0-9\-/]+', numero):
                OperacoesValidacao.adicionar_mensagens_erros('numero', "O campo 'número' deve ter apenas letras, números, hífens e barras ou ser 'S/N'.", errors)
            elif not re.search(r'\d', numero):
                OperacoesValidacao.adicionar_mensagens_erros('numero', "O campo 'número' deve ter pelo menos um dígito, a menos que seja 'S/N'.", errors)
            if len(numero) < 3:
                OperacoesValidacao.adicionar_mensagens_erros('numero', "O campo 'número' deve ter pelo menos 10 caracteres.", errors)
            if len(numero) > 10:
                OperacoesValidacao.adicionar_mensagens_erros('numero', "O campo 'número' deve ter no máximo 150 caracteres.", errors)
    
    @staticmethod
    def validar_complemento(complemento:str, errors:dict) -> None:
