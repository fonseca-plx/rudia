from django.shortcuts import get_object_or_404
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from usuarios.models import Usuario, Rudiero, Parceiro
from viagem.models import Viagem
from viagem.serializers import ViagemListaSerializer


class RudieroViagensView(APIView):
    queryset = Rudiero.objects.all()
    def get(self, request, user_id):
        rudiero = get_object_or_404(Rudiero, id=user_id)
        viagens_criadas_usuario =  Viagem.objects.filter(rudiero=rudiero)
        if not viagens_criadas_usuario.exists():
            return Response(
                {"mensagem": "Este rudiero ainda não possui viagens."},
                status=status.HTTP_200_OK
            )
        serializer = ViagemListaSerializer(viagens_criadas_usuario, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)