from .operacoes_gerais import OperacoesValidacao
from .enumerates_modelos import StatusAprovacaoChoices, DiaSemanaChoices
from django.db import models
from typing import Optional
from datetime import time
from decimal import Decimal
import re
import os

class ValidacaoServico:
    @staticmethod
    def validar_cnpj(cnpj:str, errors:dict, id_update: Optional[int] = None) -> str:
        ''' Importações Necessárias para Validar CNPJ '''
        from rudia.models import Servico

        '''
        Validações de CNPJ
        1. CNPJ é obrigatório
        2. CNPJ deve ser único
        3. CNPJ deve conter exatamente 14 dígitos
        '''
        if not cnpj or not cnpj.strip():
            OperacoesValidacao.adicionar_mensagens_erros('cnpj', "O campo CNPJ é obrigatório.", errors)
            return cnpj
        if OperacoesValidacao.validar_unicidade({"cnpj": cnpj}, Servico, id_update):
            OperacoesValidacao.adicionar_mensagens_erros('cnpj', "Já existe um serviço com esse CNPJ.", errors)
            return cnpj
        
        if not re.fullmatch(r'^\d{14}$', cnpj):
            OperacoesValidacao.adicionar_mensagens_erros('cnpj', "O CNPJ deve conter exatamente 14 dígitos.", errors)
        
        return cnpj.strip()
        
    
    @staticmethod
    def validar_nome_servico(nome_servico:str, errors:dict) -> str:
        '''
        Validações de Nome do Serviço
        1. Nome do serviço é obrigatório
        2. Nome do serviço deve conter apenas letras e números; espaços, pontos, hífens únicos e sem espaços no inicio e no fim.
        3. Nome do serviço deve conter pelo menos 10 caracteres
        4. Nome do serviço deve conter no máximo 100 caracteres
        '''
        if not nome_servico or not nome_servico.strip():
            OperacoesValidacao.adicionar_mensagens_erros('nome_servico', "O campo Nome é obrigatório.", errors)
            return nome_servico
        
        if not OperacoesValidacao.contem_apenas_lephn(nome_servico):
            OperacoesValidacao.adicionar_mensagens_erros('nome_servico', "O nome do serviço contém caracteres inválidos. Permitidos: letras e números; espaços, pontos, hífens únicos e sem espaços no inicio e no fim.", errors)
        if len(nome_servico) < 10:
            OperacoesValidacao.adicionar_mensagens_erros('nome_servico', "O nome do serviço deve conter pelo menos 10 caracteres.", errors)
        if len(nome_servico) > 100:
            OperacoesValidacao.adicionar_mensagens_erros('nome_servico', "O nome do serviço deve conter no máximo 100 caracteres.", errors)
        
        return nome_servico.strip()
    
    @staticmethod
    def validar_descricao_servico(descricao_servico:str, errors:dict) -> str:
        '''
        Validações de Descrição do Serviço
        1. Descrição do serviço é obrigatória
        2. Descrição do serviço deve conter apenas letras e números; espaços, pontos, hífens únicos e sem espaços no inicio e no fim.
        3. Descrição do serviço deve conter pelo menos 20 caracteres
        4. Descrição do serviço deve conter no máximo 500 caracteres
        '''
        if not descricao_servico or not descricao_servico.strip():
            OperacoesValidacao.adicionar_mensagens_erros('descricao_servico', "O campo Descrição é obrigatório.", errors)
            return descricao_servico
        
        if not OperacoesValidacao.contem_apenas_lephn(descricao_servico):
            OperacoesValidacao.adicionar_mensagens_erros('descricao_servico', "A descrição do serviço contém caracteres inválidos. Permitidos: letras e números; espaços, pontos, hífens únicos e sem espaços no inicio e no fim.", errors)
        if len(descricao_servico) < 20:
            OperacoesValidacao.adicionar_mensagens_erros('descricao_servico', "A descrição do serviço deve conter pelo menos 20 caracteres.", errors)
        if len(descricao_servico) > 500:
            OperacoesValidacao.adicionar_mensagens_erros('descricao_servico', "A descrição do serviço deve conter no máximo 500 caracteres.", errors)
        
        return descricao_servico.strip()

    @staticmethod
    def validar_codigo_servico(codigo_servico:str, errors:dict, id_update: Optional[int] = None) -> str:
        ''' Importações Necessárias para Validar Código de Serviço '''
        from rudia.models import Servico

        '''
        Validações de Código do Serviço
        1. Código do serviço é obrigatório
        2. Código do servico é único
        3. Código do serviço deve conter # (inicio) e conter exatamente 10 caracteres sendo apenas números e letras maiúsculas (#A2J4LMN3PF)
        '''
        if not codigo_servico or not codigo_servico.strip():
            OperacoesValidacao.adicionar_mensagens_erros('codigo_servico', "O campo Código é obrigatório.", errors)
            return codigo_servico
        if OperacoesValidacao.validar_unicidade({"codigo_servico": codigo_servico}, Servico, id_update):
            OperacoesValidacao.adicionar_mensagens_erros('codigo_servico', "Já existe um serviço com esse código.", errors)
            return codigo_servico
    
        if not re.fullmatch(r'^#[A-Z0-9]{10}$', codigo_servico):
            OperacoesValidacao.adicionar_mensagens_erros('codigo_servico', "O código deve começar com '#' e conter exatamente 10 caracteres sendo apenas números ou letras maiúsculas, como: #A2J4LMN3PF.", errors)
        
        return codigo_servico.strip()

    @staticmethod
    def validar_capacidade_servico(capacidade_servico:int, errors:dict) -> None:
        '''
        Validações de Capacidade do Serviço
        1. Capacidade do serviço deve ser um número inteiro
        2. capacidade do serviço deve ser maior que zero.
        '''
        if capacidade_servico is not None:
            if not isinstance(capacidade_servico, int):
                OperacoesValidacao.adicionar_mensagens_erros('capacidade', "A capacidade do serviço deve ser um número inteiro.", errors)
            elif capacidade_servico <= 0:
                OperacoesValidacao.adicionar_mensagens_erros('capacidade', "A capacidade do serviço deve ser maior que zero.", errors)           
    
    @staticmethod
    def validar_preco_servico(preco_minimo:Decimal, preco_maximo:Decimal, errors:dict) -> None:
        '''
        Validações de Preço do Serviço
        1. Preço mínimo e máximo são obrigatórios
        2. Preço mínimo e máximo devem ser números positivos maiores que zero
        3. Preço mínimo deve ser menor ou igual ao preço máximo
        '''
        if preco_minimo is None:
            OperacoesValidacao.adicionar_mensagens_erros('preco_minimo', "O campo Preço Mínimo é obrigatório.", errors)
        if preco_maximo is None:
            OperacoesValidacao.adicionar_mensagens_erros('preco_maximo', "O campo Preço Máximo é obrigatório.", errors)
        
        if preco_minimo is not None and preco_maximo is not None:
            if preco_minimo < 0:
                OperacoesValidacao.adicionar_mensagens_erros('preco_minimo', "O preço mínimo deve ser um valor maior ou igual a zero.", errors)
            if preco_maximo <= 0:
                OperacoesValidacao.adicionar_mensagens_erros('preco_maximo', "O preço máximo deve ser um valor maior que zero.", errors)
            if preco_minimo >= preco_maximo:
                OperacoesValidacao.adicionar_mensagens_erros('preco_minimo', "O preço mínimo deve ser menor que o preço máximo.", errors)
    
    @staticmethod
    def validar_observacao_status_servico(observacao:str, status_servico:str, errors:dict) -> str:
        '''
        Validações de Observação de Status de Serviço
        1. Observação é obrigatória quando o status do serviço é 'Aprovado' ou 'Reprovado'
        2. Observação deve conter apenas letras e números; espaços, pontos, hífens únicos e sem espaços no inicio e no fim.
        3. Observação deve conter pelo menos 10 caracteres
        4. Observação deve conter no máximo 500 caracteres
        '''
        ValidacaoServico.validar_status_servico(status_servico, errors)
        if status_servico in ['Aprovado', 'Reprovado']:
            if not observacao or not observacao.strip():
                OperacoesValidacao.adicionar_mensagens_erros('observacao_status_servico', "A observação é obrigatória quando o status do serviço é 'Aprovado' ou 'Reprovado'.", errors)
                return observacao

            if not OperacoesValidacao.contem_apenas_lephn(observacao):
                OperacoesValidacao.adicionar_mensagens_erros('observacao_status_servico', "A observação contém caracteres inválidos. Permitidos: letras e números; espaços, pontos, hífens únicos e sem espaços no inicio e no fim.", errors)
            if len(observacao) < 10:
                OperacoesValidacao.adicionar_mensagens_erros('observacao_status_servico', "A observação deve conter pelo menos 10 caracteres.", errors)
            if len(observacao) > 500:
                OperacoesValidacao.adicionar_mensagens_erros('observacao_status_servico', "A observação deve conter no máximo 500 caracteres.", errors)
            
        return observacao.strip() if observacao else ""
    
    @staticmethod
    def validar_status_servico(status_servico:str, errors:dict) -> None:
        '''
        Validações de Status do Serviço
        1. Status do serviço deve ser 'Em Análise', 'Aprovado' ou 'Reprovado'
        '''
        if status_servico not in [choice[0] for choice in StatusAprovacaoChoices.choices]:
            OperacoesValidacao.adicionar_mensagens_erros('status_servico', "O status do serviço deve ser 'Em Análise', 'Aprovado' ou 'Reprovado'.", errors)
    
    @staticmethod
    def validar_servico(servico: models.Model, errors:dict) -> None:
        ''' Importações Necessárias para Validar Serviço '''
        from rudia.models import Servico

        '''
        Validações da Chave Estrangeira Serviço
        1. Serviço é obrigatório
        2. Serviço deve existir
        '''
        OperacoesValidacao.validar_foreign_key("servico", servico, "Serviço", Servico, errors)



class ValidacaoHorario:
    @staticmethod
    def validar_dia_semana(dia_semana:str, errors:dict) -> None:
        '''
        Validações de Dia da Semana
        1. Dia da semana é obrigatório
        2. Dia da semana deve ser um dos dias válidos
        '''
        if not dia_semana:
            OperacoesValidacao.adicionar_mensagens_erros('dia_semana', "O campo Dia da Semana é obrigatório.", errors)
        elif dia_semana not in [choice[0] for choice in DiaSemanaChoices.choices]:
            OperacoesValidacao.adicionar_mensagens_erros('dia_semana', "O dia da semana deve ser Segunda-Feira, Terça-Feira, Quarta-Feira, Quinta-Feira, Sexta-Feira, Sábado ou Domingo.", errors)

    @staticmethod
    def validar_hora_inicio_fim(hora_inicio:time, hora_fim:time, errors:dict) -> None:
        '''
        Validações de Hora de Início e Fim
        1. Hora de início e fim são obrigatórias
        2. Hora de início e fim devem ser horários válidos
        3. Hora de início deve ser menor que a hora de fim
        '''
        if not hora_inicio:
            OperacoesValidacao.adicionar_mensagens_erros('hora_inicio', "O campo Hora de Início é obrigatório.", errors)
        if not hora_fim:
            OperacoesValidacao.adicionar_mensagens_erros('hora_fim', "O campo Hora de Fim é obrigatório.", errors)
        
        if hora_inicio and hora_fim:
            if not isinstance(hora_inicio, time):
                OperacoesValidacao.adicionar_mensagens_erros('hora_inicio', "A hora de início deve ser um horário válido.", errors)
            if not isinstance(hora_fim, time):
                OperacoesValidacao.adicionar_mensagens_erros('hora_fim', "A hora de fim deve ser um horário válido.", errors)
            
            if isinstance(hora_inicio, time) and isinstance(hora_fim, time):
                if hora_inicio >= hora_fim:
                    OperacoesValidacao.adicionar_mensagens_erros('hora_inicio', "A hora de início deve ser menor que a hora de fim.", errors)



class ValidacaoImagemServico:
    @staticmethod
    def validar_imagem_servico(imagem_servico, errors:dict) -> None:
        '''
        Validações de Imagem do Serviço
        1. Imagem do serviço é obrigatória
        2. Imagem do serviço deve ser uma imagem válida (jpg, jpeg, png)
        3. Tamanho máximo da imagem do serviço é 5MB
        '''
        if not imagem_servico:
            OperacoesValidacao.adicionar_mensagens_erros('imagem_servico', "O campo Imagem do Serviço é obrigatório.", errors)
            return
        
        nome, extensao = os.path.splitext(imagem_servico.name.lower())
        extensoes_permitidas = ['.jpg', '.jpeg', '.png']
        
        if extensao not in extensoes_permitidas:
            OperacoesValidacao.adicionar_mensagens_erros('imagem_servico', "A imagem do serviço deve ser uma imagem válida (jpg, jpeg, png).", errors)
        if imagem_servico.size > 5 * 1024 * 1024:
            OperacoesValidacao.adicionar_mensagens_erros('imagem_servico', "O tamanho máximo da imagem do serviço é 5MB.", errors)
