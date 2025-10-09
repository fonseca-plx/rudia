from rudia.validacoes_modelos.operacoes_gerais import OperacoesValidacao
from django.core.exceptions import ValidationError
from rudia.models import Parceiro, Usuario, Cidade
from django.db import transaction

class CadastrarParceiroService:
    @staticmethod
    def cadastrar_parceiro(usuario_data, cidade_id):
        """
        Cadastra um novo parceiro e o vincula a um usuário.
        """
        errors = {}

        # Verifica se o id da cidade é um número válido
        if not cidade_id.isdigit():
            OperacoesValidacao.adicionar_mensagens_erros('cidade', "Selecione uma cidade", errors)
            raise ValidationError(errors)

        # Verifica se a senha e a confirmação de senha são iguais
        if usuario_data['password'] != usuario_data['confirm_password']:
            OperacoesValidacao.adicionar_mensagens_erros('confirm_password', "As senhas devem ser iguais", errors)

        with transaction.atomic():
            usuario = Usuario(
                username=usuario_data['username'],
                password=usuario_data['password'],
                nome=usuario_data['nome'],
                email=usuario_data['email'],
                telefone=usuario_data['telefone'],
            )
            try:
                usuario.full_clean()
            except ValidationError as dict_errors:
                OperacoesValidacao.adicionar_erros_de_validation_error(dict_errors, errors)

            usuario.set_password(usuario_data['password'])
            usuario.save()

            cidade = Cidade.objects.get(id=cidade_id)

            parceiro = Parceiro(
                usuario=usuario,
                cidade=cidade,
            )
            try:
                parceiro.full_clean()
            except ValidationError as dict_errors:
                OperacoesValidacao.adicionar_erros_de_validation_error(dict_errors, errors)

            if errors:
                raise ValidationError(errors)
            # Se não houver erros, salva o parceiro no banco de dados
            parceiro.save()
