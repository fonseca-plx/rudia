from rest_framework import serializers
from .estado import EstadoSerializer
from rudia.models import Cidade, Estado

class CidadeSerializer(serializers.ModelSerializer):
    estado = EstadoSerializer(read_only=True)
    estado_id = serializers.PrimaryKeyRelatedField(
        queryset=Estado.objects.all(), write_only=True
    )

    class Meta:
        model = Cidade
        fields = ('id', 'nome', 'estado', 'estado_id')
