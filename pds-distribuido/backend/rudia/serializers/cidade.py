from rest_framework import serializers
from .estado import EstadoSerializer
from rudia.models import Cidade, Estado

class CidadeSerializer(serializers.ModelSerializer):
    estado = EstadoSerializer(read_only=True)
    estado_id = serializers.PrimaryKeyRelatedField(
        queryset=Estado.objects.all(), write_only=True
    )
    cidade_formatada = serializers.ReadOnlyField()

    class Meta:
        model = Cidade
        fields = ('id', 'nome', 'estado', 'estado_id', 'cidade_formatada')
