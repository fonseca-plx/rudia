from .operacoes_gerais import OperacoesValidacao
from .enumerates_modelos import SexoChoices, StatusAprovacaoChoices
from django.db import models
from django.core.validators import validate_email
from django.core.exceptions import ValidationError
from typing import Optional
from dateutil.relativedelta import relativedelta
from datetime import date
import os
import re

class ValidacaoUsuario:
    @staticmethod
    def validar_username(username:str, errors:dict, id_update: Optional[int] = None) -> str:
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
        7. Username não pode iniciar com '@'
        8. Username deve conter apenas letras sem acentos, números e (!, @, #, $, %, &, *, _)."
        9. Username não pode conter pontos ou espaços
        10. Username não pode conter símbolos repetidos consecutivos, como '__'
        11. Username não pode conter apenas números
        '''
        RESERVADOS = ['admin', 'root', 'support', 'login', 'cadastrar', 'user', 'null']

        if not username or not username.strip():
            OperacoesValidacao.adicionar_mensagens_erros('username', "O campo Username é obrigatório.", errors)
            return username
        if OperacoesValidacao.validar_unicidade({"username": username}, User, id_update):
            OperacoesValidacao.adicionar_mensagens_erros('username', "Já existi um usuário com esse username.", errors)
            return username
        if username in RESERVADOS:
            OperacoesValidacao.adicionar_mensagens_erros('username', "Este username não está disponível.", errors)
            return username
        
        if len(username) < 5:
            OperacoesValidacao.adicionar_mensagens_erros('username', "O username deve conter pelo menos 5 caracteres.", errors)
        if len(username) > 150:
            OperacoesValidacao.adicionar_mensagens_erros('username', "O username deve conter no máximo 150 caracteres.", errors)
        if len(re.findall(r'[a-zA-Z]', username)) < 3:
            OperacoesValidacao.adicionar_mensagens_erros('username', "O username deve conter pelo menos 3 letras.", errors)
        if username.startswith("@"):
            OperacoesValidacao.adicionar_mensagens_erros('username', "O username não pode começar com '@'.", errors)
        if re.search(r'[^\w!@#$%&*]', username):
            OperacoesValidacao.adicionar_mensagens_erros('username', "O username contém caracteres inválidos. Permitidos: letras sem acentos, números e (!, @, #, $, %, &, *, _).", errors)
        if re.search(r'[.\s]', username):
            OperacoesValidacao.adicionar_mensagens_erros('username', "O username não pode conter pontos ou espaços.", errors)
        if re.search(r'([^\w\s])\1', username):
            OperacoesValidacao.adicionar_mensagens_erros('username', "O username não pode conter símbolos repetidos consecutivos, como '__'.", errors)
        if username.isdigit():     
            OperacoesValidacao.adicionar_mensagens_erros('username', "O username não pode conter apenas números.", errors)
        
        return username.strip()

    @staticmethod
    def validar_email(email:str, errors:dict, id_update: Optional[int] = None) -> str:
        ''' Importações Necessárias para Validar E-mail '''
        from django.contrib.auth.models import User

        '''
        Validações de E-mail
        1. E-mail é obrigatório
        2. E-mail deve ser único
        3. E-mail deve ser um endereço de e-mail válido
        4. E-mail deve conter no máximo 254 caracteres
        '''
        if not email or not email.strip():
            OperacoesValidacao.adicionar_mensagens_erros('email', "O campo E-mail é obrigatório.", errors)
            return email
        if OperacoesValidacao.validar_unicidade({"email": email}, User, id_update):
            OperacoesValidacao.adicionar_mensagens_erros('email', "Já existe um usuário com esse e-mail.", errors)
            return email
        
        try:
            validate_email(email)
        except ValidationError:
            OperacoesValidacao.adicionar_mensagens_erros('email', "O e-mail deve ser um endereço de e-mail válido.", errors)
            return email
        
        if len(email) > 254:
            OperacoesValidacao.adicionar_mensagens_erros('email', "O e-mail deve conter no máximo 254 caracteres.", errors)
        
        return email.strip()
            
    @staticmethod
    def validar_senha(senha:str, errors:dict) -> str:
        '''
        Validações de Senha
        1. Senha é obrigatória
        2. Senha deve conter pelo menos 8 caracteres
        3. Senha deve conter no maximo 128 caracteres
        4. Senha deve conter pelo menos uma letra maiúscula
        5. Senha deve conter pelo menos uma letra minúscula
        6. Senha deve conter pelo menos um número
        7. Senha deve conter pelo menos um caractere especial (!, @, #, $, %, &, *, _).
        8. Senha não pode conter espaços em branco
        '''
        if not senha or not senha.strip():
            OperacoesValidacao.adicionar_mensagens_erros('senha', "O campo Senha é obrigatório.", errors)
            return senha
        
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
        if not re.search(r'[!@#$%&*_]', senha):
            OperacoesValidacao.adicionar_mensagens_erros('senha', "A senha deve conter pelo menos um caractere especial (!, @, #, $, %, &, *, _).", errors)
        if re.search(r'\s', senha):
            OperacoesValidacao.adicionar_mensagens_erros('senha', "A senha não pode conter espaços em branco.", errors)
        
        return senha.strip()

    @staticmethod
    def validar_nome(nome:str, errors:dict) -> str:
        '''
        Validações de Nome
        1. Nome é obrigatório
        2. Nome deve conter apenas letras, espaços únicos e sem espaços no inicio e no fim
        3. Nome deve conter pelo menos 10 caracteres
        4. Nome deve conter no máximo 150 caracteres
        '''
        if not nome or not nome.strip():
            OperacoesValidacao.adicionar_mensagens_erros('nome', "O campo Nome é obrigatório.", errors)
            return nome
        
        if not OperacoesValidacao.contem_apenas_letras_e_espacos(nome):
            OperacoesValidacao.adicionar_mensagens_erros('nome', "O nome contém caracteres inválidos. Permitidos: letra, espaços únicos e sem espaços no inicio e no fim.", errors)
        if len(nome) < 10:
                OperacoesValidacao.adicionar_mensagens_erros('nome', "O nome deve conter pelo menos 10 caracteres.", errors)
        if len(nome) > 150:
            OperacoesValidacao.adicionar_mensagens_erros('nome', "O nome deve conter no máximo 150 caracteres.", errors)
        
        return nome.strip()

    @staticmethod
    def validar_telefone(telefone:str, errors:dict, id_update: Optional[int] = None) -> str:
        ''' Importações Necessárias para Validar Telefone '''
        from rudia.models import Usuario, Administrador

        '''
        Validações de Telefone
        1. Telefone deve ser único
        2. Telefone deve conter exatamente 11 dígitos
        '''
        if telefone and telefone.strip():
            if OperacoesValidacao.validar_unicidade({"telefone": telefone}, Usuario, id_update) or OperacoesValidacao.validar_unicidade({"telefone": telefone}, Administrador, id_update):
                OperacoesValidacao.adicionar_mensagens_erros('telefone', "Já existe um usuário com esse telefone.", errors)
            elif not re.fullmatch(r'^\d{11}$', telefone):
                OperacoesValidacao.adicionar_mensagens_erros('telefone', "O telefone deve conter exatamente 11 dígitos.", errors)
        
        return telefone.strip() if telefone else None
    
    @staticmethod
    def validar_sexo(sexo:str, errors:dict) -> None:
        '''
        Validações de Sexo
        1. Sexo deve ser 'Masculino' ou 'Feminino'
        '''
        if sexo and sexo not in [choice[0] for choice in SexoChoices.choices]:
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
                OperacoesValidacao.adicionar_mensagens_erros('data_nascimento', "A data de nascimento deve ser uma data válida.", errors)
                return
            
            hoje = date.today()
            limite_maximo = hoje - relativedelta(years=18)
            limite_minimo = hoje - relativedelta(years=120)

            if data_nascimento > hoje:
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
            nome, extensao = os.path.splitext(foto_perfil.name.lower())
            extensoes_permitidas = ['.jpg', '.jpeg', '.png']

            if extensao not in extensoes_permitidas:
                OperacoesValidacao.adicionar_mensagens_erros('foto_perfil', "A foto de perfil deve ser uma imagem válida (jpg, jpeg, png).", errors)
            if foto_perfil.size > 5 * 1024 * 1024:
                OperacoesValidacao.adicionar_mensagens_erros('foto_perfil', "O tamanho máximo da foto de perfil é 5MB.", errors)
    
    @staticmethod
    def validar_observacao_status_parceria(observacao:str, status_parceria:str, errors:dict) -> str:
        '''
        Validações de Observação de Status de Parceria
        1. Observação é obrigatória quando o status de parceria é 'Aprovado' ou 'Reprovado'
        2. Observação deve conter apenas letras e números; espaços, pontos, hífens únicos e sem espaços no inicio e no fim.
        3. Observação deve conter pelo menos 10 caracteres
        4. Observação deve conter no máximo 500 caracteres
        '''
        ValidacaoUsuario.validar_status_parceria(status_parceria, errors)
        if status_parceria in ['Aprovado', 'Reprovado']:
            if not observacao or not observacao.strip():
                OperacoesValidacao.adicionar_mensagens_erros('observacao_status_parceria', "A observação é obrigatória quando o status da parceria é 'Aprovado' ou 'Reprovado'.", errors)
                return observacao
            
            if not OperacoesValidacao.contem_apenas_lephn(observacao):
                OperacoesValidacao.adicionar_mensagens_erros('observacao_status_parceria', "A observação contém caracteres inválidos. Permitidos: letras e números; espaços, pontos, hífens únicos e sem espaços no inicio e no fim.", errors)
            if len(observacao) < 10:
                OperacoesValidacao.adicionar_mensagens_erros('observacao_status_parceria', "A observação deve conter pelo menos 10 caracteres.", errors)
            if len(observacao) > 500:
                OperacoesValidacao.adicionar_mensagens_erros('observacao_status_parceria', "A observação deve conter no máximo 500 caracteres.", errors)
                
        return observacao.strip() if observacao else ""

    @staticmethod
    def validar_status_parceria(status_parceria:str, errors:dict) -> None:
        '''
        Validações de Status da Parceria
        1. Status da parceria deve estar 'Em Análise', 'Aprovado' ou 'Reprovado'
        '''
        if status_parceria not in [choice[0] for choice in StatusAprovacaoChoices.choices]:
            OperacoesValidacao.adicionar_mensagens_erros('status_parceria', "O status da parceria deve estar 'Em Análise', 'Aprovado' ou 'Reprovado'.", errors)
        
    @staticmethod
    def validar_usuario(usuario: models.Model, errors:dict, instancia_atual: models.Model = None) -> None:
        ''' Importações Necessárias para Validar Usuário '''
        from rudia.models import Usuario
    
        '''
        Validações da Chave Estrangeira Usuário
        1. Usuario é obrigatório
        2. Usuario deve existir
        3. Usuario não pode estar vinculado a um Rudiero ou a um Parceiro
        '''

        if OperacoesValidacao.validar_foreign_key("usuario", usuario, "Usuário", Usuario, errors):
            rudiero_vinculado = getattr(usuario, 'rudiero', None)
            parceiro_vinculado = getattr(usuario, 'parceiro', None)

            if rudiero_vinculado and rudiero_vinculado != instancia_atual:
                OperacoesValidacao.adicionar_mensagens_erros('usuario', "O usuário já está vinculado a um Rudiero.", errors)
            if parceiro_vinculado and parceiro_vinculado != instancia_atual:
                OperacoesValidacao.adicionar_mensagens_erros('usuario', "O usuário já está vinculado a um Parceiro.", errors)
    
    @staticmethod
    def validar_rudiero(rudiero: models.Model, errors:dict) -> None:
        ''' Importações Necessárias para Validar Rudiero '''
        from rudia.models import Rudiero

        '''
        Validações da Chave Estrangeira Rudiero
        1. Rudiero é obrigatório
        2. Rudiero deve existir
        '''
        OperacoesValidacao.validar_foreign_key("rudiero", rudiero, "Rudiero", Rudiero, errors)

    @staticmethod
    def validar_parceiro(parceiro: models.Model, errors:dict) -> None:
        ''' Importações Necessárias para Validar Parceiro '''
        from rudia.models import Parceiro

        '''
        Validações da Chave Estrangeira Parceiro
        1. Parceiro é obrigatório
        2. Parceiro deve existir
        '''
        OperacoesValidacao.validar_foreign_key("parceiro", parceiro, "Parceiro", Parceiro, errors)
