from rudia.models import Parceiro
from django.core.exceptions import ValidationError

class CasosDeUsoParceiro:

    @staticmethod
    def buscarParceiroPorId(parceiroId):
        # busca um parceiro pelo id
        try:
            return Parceiro.objects.get(id=parceiroId)
        except Parceiro.DoesNotExist:
            return None
    

    @staticmethod
    def atualizarParceiro(parceiroId, statusParceria=None, observacaoStatusParceria=None,  nome=None, username=None, email=None, senha=None, telefone=None, fotoPerfil=None):
        # atualiza os dados desejados de um parceiro
        parceiro = CasosDeUsoParceiro.buscarParceiroPorId(parceiroId)
        if not parceiro:
            raise ValueError("Parceiro não encontrado")
        
        parceiro.nome = nome
        parceiro.username = username
        parceiro.email = email
        parceiro.senha = senha
        parceiro.telefone = telefone
        parceiro.status_parceria = statusParceria
        parceiro.observacao_status_parceria = observacaoStatusParceria
        if fotoPerfil is not None:
            parceiro.nome = fotoPerfil

        try:
            parceiro.full_clean()
        except ValidationError as e:
            raise e
        parceiro.save()
        return parceiro