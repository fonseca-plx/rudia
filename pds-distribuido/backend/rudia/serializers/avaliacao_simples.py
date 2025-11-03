from rest_framework import serializers
from rudia.models import AvalicaoServico

class AvaliacaoSimplesSerializer(serializers.ModelSerializer):
    """Serializer simplificado para avaliações - usado em listagens de serviços"""
    class Meta:
        model = AvalicaoServico
        fields = ('id', 'nota')
