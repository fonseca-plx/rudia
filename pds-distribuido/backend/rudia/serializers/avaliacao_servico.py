from rest_framework import serializers
from rudia.models import AvalicaoServico, Servico
from .servico import ServicoSerializer

class AvaliacaoServicoSerializer(serializers.ModelSerializer):
    servico_id = serializers.PrimaryKeyRelatedField(
        queryset=Servico.objects.all(), write_only=True
    )
    class Meta:
        model = AvalicaoServico
        fields = '__all__'