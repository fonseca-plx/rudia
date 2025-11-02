from rest_framework import serializers
from rudia.models import Cidade

class CidadeSimplesSerializer(serializers.ModelSerializer):
    """Serializer simplificado para listagem de cidades"""
    class Meta:
        model = Cidade
        fields = ('id', 'nome')
