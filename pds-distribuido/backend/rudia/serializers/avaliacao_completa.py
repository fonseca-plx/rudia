from rest_framework import serializers
from rudia.models import AvalicaoServico
from .rudiero import RudieroSerializer

class AvaliacaoCompletaSerializer(serializers.ModelSerializer):
    """Serializer completo para avaliações - usado em detalhes de serviços"""
    rudiero = RudieroSerializer(read_only=True)
    
    class Meta:
        model = AvalicaoServico
        fields = ('id', 'nota', 'comentario', 'rudiero')
