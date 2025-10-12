'''Arquivo de utilitários para facilitar operações comuns.'''
from datetime import date
from decimal import Decimal

class Utilitarios:
    @staticmethod
    def formatar_data(data: date, formato='%d/%m/%Y') -> str: 
        '''Formata uma data para o formato especificado.'''
        return data.strftime(formato)
    
    @staticmethod
    def formatar_hora(hora: date, formato='%H:%M:%S') -> str:
        '''Formata uma hora para o formato especificado.'''
        return hora.strftime(formato)

    @staticmethod
    def formatar_data_hora(data_hora: date, formato='%d/%m/%Y %H:%M:%S') -> str:
        '''Formata uma data e hora para o formato especificado.'''
        return data_hora.strftime(formato)

    @staticmethod
    def calcular_idade(data_nascimento : date) -> int:
        '''Calcula a idade com base na data de nascimento.'''
        hoje = date.today()
        aniversario_ja_passou = (hoje.month, hoje.day) >= (data_nascimento.month, data_nascimento.day)

        return hoje.year - data_nascimento.year - (0 if aniversario_ja_passou else 1)
    
    @staticmethod
    def formatar_moeda(valor: Decimal) -> str:
        '''Formata um valor decimal como moeda em Real Brasileiro.'''
        import locale
        locale.setlocale(locale.LC_ALL, 'pt_BR.UTF-8')
        return locale.currency(valor, grouping=True)