from rudia.models import Parceiro, Usuario, Cidade
from django.db import transaction

class CadastrarParceiroService:
    @staticmethod
    def cadastrar_parceiro(usuario_data, cidade_id):
        """
        Cadastra um novo parceiro e o vincula a um usuário.
        """
        with transaction.atomic():
            usuario = Usuario(
                username=usuario_data['username'],
                password=usuario_data['password'],
                nome=usuario_data['nome'],
                email=usuario_data['email'],
                telefone=usuario_data['telefone'],
            )
            usuario.save()
            cidade_estado = Cidade.objects.get(id=cidade_id)
            parceiro = Parceiro(
                usuario=usuario,
                cidade_estado=cidade_estado,
            )
            parceiro.save()
            return parceiro
        return None
