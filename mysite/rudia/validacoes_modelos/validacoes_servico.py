from rudia.validacoes_modelos.operacoes_gerais import OperacoesValidacao
from django.db import models
from typing import Optional
from datetime import time
from decimal import Decimal
import re

class ValidacaoServico:
    @staticmethod
    def validar_cnpj(cnpj:str, errors:dict, id_update: Optional[int] = None) -> None:
        ''' Importações Necessárias para Validar CNPJ '''
        from rudia.models import Servico

        '''
        Validações de CNPJ
        1. CNPJ é obrigatório
        2. CNPJ deve ser único
        3. CNPJ deve conter exatamente 14 dígitos
        '''
        if not cnpj:
            OperacoesValidacao.adicionar_mensagens_erros('cnpj', "O campo 'CNPJ' é obrigatório.", errors)
        elif OperacoesValidacao.validar_unicidade({"cnpj": cnpj}, Servico, id_update):
            OperacoesValidacao.adicionar_mensagens_erros('cnpj', "Já existe um serviço com esse CNPJ.", errors)
        elif not re.match(r'^\d{14}$', cnpj):
            OperacoesValidacao.adicionar_mensagens_erros('cnpj', "O CNPJ deve conter exatamente 14 dígitos.", errors)
    
    @staticmethod
    def validar_nome_servico(nome_servico:str, errors:dict) -> None:
        '''
        Validações de Nome do Serviço
        1. Nome do serviço é obrigatório
        2. Nome do serviço deve conter apenas letras, espaços, pontos, hífens e números
        3. Nome do serviço deve conter pelo menos 10 caracteres
        4. Nome do serviço deve conter no máximo 100 caracteres
        '''
        if not nome_servico:
            OperacoesValidacao.adicionar_mensagens_erros('nome_servico', "O campo 'nome' é obrigatório.", errors)
        else:
            if not OperacoesValidacao.contem_apenas_lephn(nome_servico):
                OperacoesValidacao.adicionar_mensagens_erros('nome_servico', "O nome do serviço deve conter apenas letras, espaços, pontos, hífens e números.", errors)
            if len(nome_servico) < 10:
                OperacoesValidacao.adicionar_mensagens_erros('nome_servico', "O nome do serviço deve conter pelo menos 10 caracteres.", errors)
            if len(nome_servico) > 100:
                OperacoesValidacao.adicionar_mensagens_erros('nome_servico', "O nome do serviço deve conter no máximo 100 caracteres.", errors)
    
    @staticmethod
    def validar_descricao_servico(descricao_servico:str, errors:dict) -> None:
        '''
        Validações de Descrição do Serviço
        1. Descrição do serviço é obrigatória
        2. Descrição do serviço deve conter pelo menos 20 caracteres
        3. Descrição do serviço deve conter no máximo 500 caracteres
        '''
        if not descricao_servico:
            OperacoesValidacao.adicionar_mensagens_erros('descricao_servico', "O campo 'descrição' é obrigatório.", errors)
        else:
            if len(descricao_servico) < 20:
                OperacoesValidacao.adicionar_mensagens_erros('descricao_servico', "A descrição do serviço deve conter pelo menos 20 caracteres.", errors)
            if len(descricao_servico) > 500:
                OperacoesValidacao.adicionar_mensagens_erros('descricao_servico', "A descrição do serviço deve conter no máximo 500 caracteres.", errors)
    
    @staticmethod
    def validar_codigo_servico(codigo_servico:str, errors:dict, id_update: Optional[int] = None) -> None:
        ''' Importações Necessárias para Validar CNPJ '''
        from rudia.models import Servico

        '''
        Validações de Código do Serviço
        1. Código do serviço é obrigatório
        2. Código do servico é único
        3. Código do serviço deve conter # (inicio) e apenas letras maiúsculas e números (#A2J4LMN3P5)
        4. Código do serviço deve conter exatamente 10 caracteres
        '''
        if not codigo_servico:
            OperacoesValidacao.adicionar_mensagens_erros('codigo_servico', "O campo 'código' é obrigatório.", errors)
        elif OperacoesValidacao.validar_unicidade({"codigo_servico": codigo_servico}, Servico, id_update):
            OperacoesValidacao.adicionar_mensagens_erros('codigo_servico', "Já existe um serviço com esse código.", errors)
        else:
            if not re.match(r'^#[A-Z0-9]+$', codigo_servico):
                OperacoesValidacao.adicionar_mensagens_erros('codigo_servico', "O código do serviço deve conter # (inicio) e apenas letras maiúsculas e números.", errors)
            if len(codigo_servico) != 10:
                OperacoesValidacao.adicionar_mensagens_erros('codigo_servico', "O código do serviço deve conter exatamente 10 caracteres.", errors)

    @staticmethod
    def validar_capacidade_servico(capacidade_servico:int, errors:dict) -> None:
        '''
        Validações de Capacidade do Serviço
        1. Capacidade do serviço deve ser um número inteiro positivo
        '''
        if capacidade_servico is not None:
            if not isinstance(capacidade_servico, int) and capacidade_servico <= 0:
                OperacoesValidacao.adicionar_mensagens_erros('capacidade', "A capacidade do serviço deve ser um número inteiro positivo.", errors)
    
    @staticmethod
    def validar_preco_servico(preco_minimo:Decimal, preco_maximo:Decimal, errors:dict) -> None:
        '''
        Validações de Preço do Serviço
        1. Preço mínimo e máximo são obrigatórios
        2. Preço mínimo e máximo devem ser números positivos maiores que zero
        3. Preço mínimo deve ser menor ou igual ao preço máximo
        '''
        if preco_minimo is None:
            OperacoesValidacao.adicionar_mensagens_erros('preco_minimo', "O campo 'preço mínimo' é obrigatório.", errors)
        elif preco_maximo is None:
            OperacoesValidacao.adicionar_mensagens_erros('preco_maximo', "O campo 'preço máximo' é obrigatório.", errors)
        else:
            if preco_minimo < 0:
                OperacoesValidacao.adicionar_mensagens_erros('preco_minimo', "O preço mínimo deve ser um valor maior ou igual a zero.", errors)
            if preco_maximo <= 0:
                OperacoesValidacao.adicionar_mensagens_erros('preco_maximo', "O preço máximo deve ser um valor maior que zero.", errors)
            if preco_minimo >= preco_maximo:
                OperacoesValidacao.adicionar_mensagens_erros('preco_minimo', "O preço mínimo deve ser menor que o preço máximo.", errors)
    
    @staticmethod
    def validar_observacao_status_servico(observacao:str, status_servico:str, errors:dict) -> None:
        '''
        Validações de Observação de Status de Serviço
        1. Observação é obrigatória quando o status do serviço é 'Aprovado' ou 'Reprovado'
        2. Observação deve conter pelo menos 10 caracteres
        3. Observação não pode ser muito longa (máximo de 500 caracteres)
        '''
        ValidacaoServico.validar_status_servico(status_servico, errors)
        if status_servico in ['Aprovado', 'Reprovado']:
            if not observacao:
                OperacoesValidacao.adicionar_mensagens_erros('observacao_status_servico', "A observação é obrigatória quando o status do serviço é 'Aprovado' ou 'Reprovado'.", errors)
            else:
                if len(observacao) < 10:
                    OperacoesValidacao.adicionar_mensagens_erros('observacao_status_servico', "A observação deve conter pelo menos 10 caracteres.", errors)
                if len(observacao) > 500:
                    OperacoesValidacao.adicionar_mensagens_erros('observacao_status_servico', "A observação deve conter no máximo 500 caracteres.", errors)
    
    @staticmethod
    def validar_status_servico(status_servico:str, errors:dict) -> None:
        '''
        Validações de Status do Serviço
        1. Status do serviço deve ser 'Em Análise', 'Aprovado' ou 'Reprovado'
        '''
        if status_servico not in ['Em Análise', 'Aprovado', 'Reprovado']:
            OperacoesValidacao.adicionar_mensagens_erros('status_servico', "O status do serviço deve ser 'Em Análise', 'Aprovado' ou 'Reprovado'.", errors)

    @staticmethod
    def validar_endereco(endereco: type[models.Model], errors:dict) -> None:
        ''' Importações Necessárias para Validar Endereço '''
        from rudia.models import Endereco
    
        '''
        Validações da Chave Estrangeira Endereço
        1. Endereço é obrigatório
        2. Endereço deve existir
        '''
        
        OperacoesValidacao.validar_foreign_key("endereco", endereco, "endereço", Endereco, errors)
    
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

        
    @staticmethod
    def validar_parceiro(parceiro: type[models.Model], errors:dict) -> None:
        ''' Importações Necessárias para Validar Parceiro '''
        from rudia.models import Parceiro

        '''
        Validações da Chave Estrangeira Parceiro
        1. Parceiro é obrigatório
        2. Parceiro deve existir
        '''
        OperacoesValidacao.validar_foreign_key("parceiro", parceiro, "parceiro", Parceiro, errors)
    
    @staticmethod
    def validar_categoria(categoria: type[models.Model], tags, errors:dict) -> None:
        ''' Importações Necessárias para Validar Categoria '''
        from rudia.models import Categoria

        '''
        Validações da Chave Estrangeira Categoria
        1. Categoria é obrigatória
        2. Categoria deve existir
        '''

        if OperacoesValidacao.validar_foreign_key("categoria", categoria, "categoria", Categoria, errors):
            categorias = tags.exclude(categoria=categoria)
            if categorias.count() > 0:
                OperacoesValidacao.adicionar_mensagens_erros('tags', "Existem TAGs com categoria incompatível com o serviço", errors)
    
    @staticmethod
    def validar_servico(servico: type[models.Model], errors:dict) -> None:
        ''' Importações Necessárias para Validar Serviço '''
        from rudia.models import Servico

        '''
        Validações da Chave Estrangeira Serviço
        1. Serviço é obrigatório
        2. Serviço deve existir
        '''
        OperacoesValidacao.validar_foreign_key("servico", servico, "serviço", Servico, errors)



class ValidacaoHorario:
    @staticmethod
    def validar_dia_semana(dia_semana:str, errors:dict) -> None:
        '''
        Validações de Dia da Semana
        1. Dia da semana é obrigatório
        2. Dia da semana deve ser um dos dias válidos
        '''
        DIAS_VALIDOS = ['Segunda-Feira', 'Terça-Feira', 'Quarta-Feira', 'Quinta-Feira', 'Sexta-Feira', 'Sábado', 'Domingo']
        if not dia_semana:
            OperacoesValidacao.adicionar_mensagens_erros('dia_semana', "O campo 'dia da semana' é obrigatório.", errors)
        elif dia_semana not in DIAS_VALIDOS:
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
            OperacoesValidacao.adicionar_mensagens_erros('hora_inicio', "O campo 'hora de início' é obrigatório.", errors)
        elif not hora_fim:
            OperacoesValidacao.adicionar_mensagens_erros('hora_fim', "O campo 'hora de fim' é obrigatório.", errors)
        else:
            if not isinstance(hora_inicio, time):
                OperacoesValidacao.adicionar_mensagens_erros('hora_inicio', "A hora de início deve ser um horário válido.", errors)
            if not isinstance(hora_fim, time):
                OperacoesValidacao.adicionar_mensagens_erros('hora_fim', "A hora de fim deve ser um horário válido.", errors)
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
            OperacoesValidacao.adicionar_mensagens_erros('imagem_servico', "O campo 'imagem do serviço' é obrigatório.", errors)
        else:
            if not re.search(r'.*\.(jpg|jpeg|png)$', imagem_servico.name):
                OperacoesValidacao.adicionar_mensagens_erros('imagem_servico', "A imagem do serviço deve ser uma imagem válida (jpg, jpeg, png).", errors)
            if imagem_servico.size > 5 * 1024 * 1024:
                OperacoesValidacao.adicionar_mensagens_erros('imagem_servico', "O tamanho máximo da imagem do serviço é 5MB.", errors)
