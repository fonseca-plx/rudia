from rudia.validacoes_modelos.operacoes_gerais import OperacoesValidacao
from django.core.exceptions import ValidationError
from rudia.models import Usuario, Rudiero
from django.db import transaction

class AutoCadastroRudiero:
    @staticmethod
    def validar_dados(rudiero_data:dict):
        # Dicionário com os Erros que podem ocorre no Cadastro
        errors = {}

        # Valida se senha e confirma senha são iguais
        if rudiero_data["senha"] != rudiero_data["confirma_senha"]:
            OperacoesValidacao.adicionar_mensagens_erros('confirma_senha', "As senhas devem ser iguais", errors)
        
        with transaction.atomic():
            # Criando o Usuário com os dados informados no formúlario
            usuario = Usuario(
                username=rudiero_data["username"], 
                email=rudiero_data["email"], 
                nome=rudiero_data["nome"], 
                password=rudiero_data["senha"]
            )

            # Validações dos atributos do Usuário criado e salva o Usuário no banco de dados
            try:
                usuario.save()
            except ValidationError as dict_errors:
                OperacoesValidacao.adicionar_erros_de_validation_error(dict_errors, errors)
            
            # Criptografar a Senha
            usuario.set_password(rudiero_data["senha"])
            
            # Criando o Rudiero e vinculando o usuário criado a ele
            rudiero = Rudiero(usuario=usuario)

            # Validações dos atributos do Rudiero criado
            try:
                rudiero.full_clean()
            except ValidationError as dict_errors:
                OperacoesValidacao.adicionar_erros_de_validation_error(dict_errors, errors)
            
            # Se tiver erros retorna os erros para o template de cadastro
            if errors:
                raise ValidationError(errors)
            
            # Se não tiver erros salva no banco de dados do Rudiero criado
            rudiero.save()
