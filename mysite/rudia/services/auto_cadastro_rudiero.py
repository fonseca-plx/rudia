from rudia.validacoes_modelos.operacoes_gerais import OperacoesValidacao
from django.core.exceptions import ValidationError
from rudia.models import Usuario, Rudiero
from django.db import transaction

class AutoCadastroRudiero:
    @staticmethod
    def validar_dados(username: str, nome: str, email: str, senha: str, confirma_senha:str):
        # Dicionário com os Erros que podem ocorre no Cadastro
        errors = {}
        print(errors)

        # Valida se senha e confirma senha são iguais
        if senha != confirma_senha:
            OperacoesValidacao.adicionar_mensagens_erros('confirma_senha', "As senhas devem ser iguais", errors)
        
        print(errors)
        with transaction.atomic():
            # Criando o Usuário com os dados informados no formúlario
            usuario = Usuario(username=username, email=email, nome=nome, password=senha)

            # Validações dos atributos do Usuário criado e salva o Usuário no banco de dados
            try:
                usuario.save()
            except ValidationError as dict_errors:
                OperacoesValidacao.adicionar_erros_de_validation_error(dict_errors, errors)
            
            # Criptografar a Senha
            usuario.set_password(senha)
            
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
