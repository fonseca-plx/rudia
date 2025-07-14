from .operacoes_gerais import OperacoesValidacao
from django.db import models
from typing import Optional
from dateutil.relativedelta import relativedelta
from datetime import date
import re

class ValidacaoUsuario:
    @staticmethod
    def validar_username(username:str, errors:dict, id_update: Optional[int] = None) -> None:
        ''' Importações Necessárias para Validar Username '''
        from django.contrib.auth.models import User

        '''
        Validações de Username
        1. Username é obrigatório
        2. Username deve ser único
        3. Username não pode ser um nome reservado
        4. Username deve conter pelo menos 5 caracteres
        5. Username deve conter no máximo 150 caracteres
        6. Username deve conter pelo menos 3 letras
        7. Username não pode conter letras com acento
        8. Username não pode conter caracteres especiais, exceto (como !, @, #, $, %, &, *, etc.)
        9. Username não pode conter pontos ou espaços
        10. Username não pode conter símbolos repetidos consecutivos, como '__'
        11. Username não pode conter apenas números
        '''
        RESERVADOS = ['admin', 'root', 'support', 'login', 'cadastrar', 'user', 'null']

        if not username:
            OperacoesValidacao.adicionar_mensagens_erros('username', "O campo 'username' é obrigatório.", errors)
        elif OperacoesValidacao.validar_unicidade({"username": username}, User, id_update):
            OperacoesValidacao.adicionar_mensagens_erros('username', "Já existi um usuário com esse username.", errors)
        elif username in RESERVADOS:
            OperacoesValidacao.adicionar_mensagens_erros('username', "Este username não está disponível.", errors)
        else:
            if len(username) < 5:
                OperacoesValidacao.adicionar_mensagens_erros('username', "O username deve conter pelo menos 5 caracteres.", errors)
            if len(username) > 150:
                OperacoesValidacao.adicionar_mensagens_erros('username', "O username deve conter no máximo 150 caracteres.", errors)
            if len(re.findall(r'[a-zA-Z]', username)) < 3:
                OperacoesValidacao.adicionar_mensagens_erros('username', "O username deve conter pelo menos 3 letras.", errors)
            if re.search(r'[^\x00-\x7F]', username):
                OperacoesValidacao.adicionar_mensagens_erros('username', "O username não pode conter acentos ou caracteres especiais diferentes de (!, @, #, $, %, &, *, etc.).", errors)
            if re.search(r'[.\s]', username):
                OperacoesValidacao.adicionar_mensagens_erros('username', "O username não pode conter pontos ou espaços.", errors)
            if re.search(r'([^\w\s])\1', username):
                OperacoesValidacao.adicionar_mensagens_erros('username', "O username não pode conter símbolos repetidos consecutivos, como '__'.", errors)
            if username.isdigit():     
                OperacoesValidacao.adicionar_mensagens_erros('username', "O username não pode conter apenas números.", errors)

    @staticmethod
    def validar_email(email:str, errors:dict, id_update: Optional[int] = None) -> None:
        ''' Importações Necessárias para Validar E-mail '''
        from django.contrib.auth.models import User

        '''
        Validações de Email
        1. Email é obrigatório
        2. Email deve ser único
        3. Email deve ser um endereço de email válido
        4. Email deve conter no máximo 254 caracteres
        '''
        if not email:
            OperacoesValidacao.adicionar_mensagens_erros('email', "O campo 'email' é obrigatório.", errors)
        elif OperacoesValidacao.validar_unicidade({"email": email}, User, id_update):
            OperacoesValidacao.adicionar_mensagens_erros('email', "Já existe um usuário com esse email.", errors)
        elif not re.match(r'^[\w\.-]+@[\w\.-]+\.\w+$', email):
                OperacoesValidacao.adicionar_mensagens_erros('email', "O email deve ser um endereço de email válido.", errors)
        elif len(email) > 254:
            OperacoesValidacao.adicionar_mensagens_erros('email', "O email deve conter no máximo 254 caracteres.", errors)
            
    @staticmethod
    def validar_senha(senha:str, errors:dict) -> None:
        '''
        Validações de Senha
        1. Senha é obrigatória
        2. Senha deve conter pelo menos 8 caracteres
        3. Senha deve conter no maximo 128 caracteres
        4. Senha deve conter pelo menos uma letra maiúscula
        5. Senha deve conter pelo menos uma letra minúscula
        6. Senha deve conter pelo menos um número
        7. Senha deve conter pelo menos um caractere especial (como !, @, #, $, %, &, *, etc.)
        8. Senha não pode conter espaços em branco
        '''
        if not senha:
            OperacoesValidacao.adicionar_mensagens_erros('senha', "O campo 'senha' é obrigatório.", errors)
        else:
            if len(senha) < 8:
                OperacoesValidacao.adicionar_mensagens_erros('senha', "A senha deve conter pelo menos 8 caracteres.", errors)
            if len(senha) > 128:
                OperacoesValidacao.adicionar_mensagens_erros('senha', "A senha deve conter no máximo 128 caracteres.", errors)
            if not re.search(r'[A-Z]', senha):
                OperacoesValidacao.adicionar_mensagens_erros('senha', "A senha deve conter pelo menos uma letra maiúscula.", errors)
            if not re.search(r'[a-z]', senha):
                OperacoesValidacao.adicionar_mensagens_erros('senha', "A senha deve conter pelo menos uma letra minúscula.", errors)
            if not re.search(r'\d', senha):
                OperacoesValidacao.adicionar_mensagens_erros('senha', "A senha deve conter pelo menos um número.", errors)
            if not re.search(r'[!@#$%^&*(),.?":{}|<>]', senha):
                OperacoesValidacao.adicionar_mensagens_erros('senha', "A senha deve conter pelo menos um caractere especial.", errors)
            if re.search(r'\s', senha):
                OperacoesValidacao.adicionar_mensagens_erros('senha', "A senha não pode conter espaços em branco.", errors)

    @staticmethod
    def validar_nome(nome:str, errors:dict) -> None:
        '''
        Validações de Nome
        1. Nome é obrigatório
        2. Nome deve conter apenas letras e espaços
        3. Nome deve conter pelo menos 10 caracteres
        4. Nome deve conter no máximo 150 caracteres
        '''
        if not nome:
             OperacoesValidacao.adicionar_mensagens_erros('nome', "O campo 'nome' é obrigatório.", errors)
        else:
            if not OperacoesValidacao.contem_apenas_letras_e_espacos(nome):
                OperacoesValidacao.adicionar_mensagens_erros('nome', "O nome deve conter apenas letras e espaços.", errors)
            if len(nome) < 10:
                    OperacoesValidacao.adicionar_mensagens_erros('nome', "O nome deve conter pelo menos 10 caracteres.", errors)
            if len(nome) > 150:
                OperacoesValidacao.adicionar_mensagens_erros('nome', "O nome deve conter no máximo 150 caracteres.", errors)
    
    @staticmethod
    def validar_telefone(telefone:str, errors:dict, id_update: Optional[int] = None) -> None:
        ''' Importações Necessárias para Validar Telefone '''
        from rudia.models import Usuario, Administrador

        '''
        Validações de Telefone
        1. Telefone deve ser único
        2. Telefone deve conter exatamente 11 dígitos
        '''
        if telefone:
            if OperacoesValidacao.validar_unicidade({"telefone": telefone}, Usuario, id_update) or OperacoesValidacao.validar_unicidade({"telefone": telefone}, Administrador, id_update):
                OperacoesValidacao.adicionar_mensagens_erros('telefone', "Já existi um usuário com esse telefone.", errors)
            elif not re.match(r'^\d{11}$', telefone):
                OperacoesValidacao.adicionar_mensagens_erros('telefone', "O telefone deve conter exatamente 11 dígitos.", errors)
    
    @staticmethod
    def validar_sexo(sexo:str, errors:dict) -> None:
        '''
        Validações de Sexo
        1. Sexo deve ser 'Masculino' ou 'Feminino'
        '''
        if sexo:
            if sexo not in ['Masculino', 'Feminino']:
                OperacoesValidacao.adicionar_mensagens_erros('sexo', "O sexo deve ser Masculino ou Feminino.", errors)

    @staticmethod
    def validar_data_nascimento(data_nascimento:date, errors:dict) -> None:
        '''
        Validações de Data de Nascimento
        1. Data de nascimento deve ser uma data válida
        2. Data de nascimento não pode ser no futuro
        3. Data de nascimento deve ser de no máximo 120 anos
        4. Data de nascimento deve ser de no mínimo 18 anos
        '''
        if data_nascimento:
            if not isinstance(data_nascimento, date):
                OperacoesValidacao.adicionar_mensagens_erros('data_nascimento', "A data nascimento deve ser uma data válida.", errors)
            else:
                limite_maximo = date.today() - relativedelta(years=18)
                limite_minimo = date.today() - relativedelta(years=120)

                if data_nascimento > date.today():
                    OperacoesValidacao.adicionar_mensagens_erros('data_nascimento', "A data de nascimento não pode estar no futuro.", errors)
                if data_nascimento < limite_minimo:
                    OperacoesValidacao.adicionar_mensagens_erros('data_nascimento', "A idade máxima permitida é de 120 anos.", errors)
                if data_nascimento > limite_maximo:
                    OperacoesValidacao.adicionar_mensagens_erros('data_nascimento', "É necessário ter pelo menos 18 anos.", errors)    

    @staticmethod
    def validar_foto_perfil(foto_perfil, errors:dict) -> None:
        '''
        Validações de Foto de Perfil
        1. Foto de perfil deve ser uma imagem válida (jpg, jpeg, png)
        2. Tamanho máximo da foto de perfil é 5MB
        '''
        if foto_perfil:
            if not re.search(r'.*\.(jpg|jpeg|png)$', foto_perfil.name):
                OperacoesValidacao.adicionar_mensagens_erros('foto_perfil', "A foto de perfil deve ser uma imagem válida (jpg, jpeg, png).", errors)
            if foto_perfil.size > 5 * 1024 * 1024:
                OperacoesValidacao.adicionar_mensagens_erros('foto_perfil', "O tamanho máximo da foto de perfil é 5MB.", errors)
    
    @staticmethod
    def validar_observacao_status_parceria(observacao:str, status_parceria:str, errors:dict) -> None:
        '''
        Validações de Observação de Status de Parceria
        1. Observação é obrigatória quando o status de parceria é 'Aprovado' ou 'Reprovado'
        2. Observação deve ter pelo menos 10 caracteres
        3. Observação não pode ser muito longa (máximo de 500 caracteres)
        '''
        ValidacaoUsuario.validar_status_parceria(status_parceria, errors)
        if status_parceria in ['Aprovado', 'Reprovado']:
            if not observacao:
                OperacoesValidacao.adicionar_mensagens_erros('observacao_status_parceria', "A observação é obrigatória quando o status da parceria é 'Aprovado' ou 'Reprovado'.", errors)
            else:
                if len(observacao) < 10:
                    OperacoesValidacao.adicionar_mensagens_erros('observacao_status_parceria', "A observação deve ter pelo menos 10 caracteres.", errors)
                if len(observacao) > 500:
                    OperacoesValidacao.adicionar_mensagens_erros('observacao_status_parceria', "A observação não pode ter mais de 500 caracteres.", errors)
    
    @staticmethod
    def validar_status_parceria(status_parceria:str, errors:dict) -> None:
        '''
        Validações de Status da Parceria
        1. Status da parceria deve estar 'Em Análise', 'Aprovado' ou 'Reprovado'
        '''
        if status_parceria not in ['Em_Analise', 'Aprovado', 'Reprovado']:
            OperacoesValidacao.adicionar_mensagens_erros('status_parceria', "O status da parceria deve estar 'Em Análise', 'Aprovado' ou 'Reprovado'.", errors)

    @staticmethod
    def validar_cidade(cidade: models.Model, errors:dict) -> None:
        ''' Importações Necessárias para Validar Cidade '''
        from rudia.models import Cidade

        '''
        Validações da Chave Estrangeira Cidade
        1. Cidade é obrigatório
        2. Cidade deve existir
        '''
        
        OperacoesValidacao.validar_foreign_key("cidade", cidade, "cidade", Cidade, errors)
        
    @staticmethod
    def validar_usuario(usuario: models.Model, errors:dict, instancia_atual: models.Model = None) -> None:
        ''' Importações Necessárias para Validar Usuario '''
        from rudia.models import Usuario
    
        '''
        Validações da Chave Estrangeira Usuário
        1. Usuario é obrigatório
        2. Usuario deve existir
        3. Usuario não pode estar vinculado a um Rudiero ou a um Parceiro
        '''

        if OperacoesValidacao.validar_foreign_key("usuario", usuario, "usuário", Usuario, errors):
            rudiero_vinculado = getattr(usuario, 'rudiero', None)
            parceiro_vinculado = getattr(usuario, 'parceiro', None)

            if rudiero_vinculado and rudiero_vinculado != instancia_atual:
                OperacoesValidacao.adicionar_mensagens_erros('usuario', "O usuário já está vinculado a um Rudiero.", errors)
            if parceiro_vinculado and parceiro_vinculado != instancia_atual:
                OperacoesValidacao.adicionar_mensagens_erros('usuario', "O usuário já está vinculado a um Parceiro.", errors)
