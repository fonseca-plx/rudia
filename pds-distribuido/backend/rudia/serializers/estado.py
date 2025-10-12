from rest_framework import serializers
from rudia.models import Estado

class EstadoSerializer(serializers.ModelSerializer):
    estado_formatado = serializers.ReadOnlyField()

    class Meta:
        model = Estado
        fields = ('id', 'nome', 'sigla', 'estado_formatado')
