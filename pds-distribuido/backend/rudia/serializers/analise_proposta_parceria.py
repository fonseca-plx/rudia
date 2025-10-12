from rest_framework import serializers
from .parceiro import ParceiroSerializer
from rudia.models import AnalisePropostaParceria , Parceiro

class AnalisePropostaParceriaSerializer(serializers.ModelSerializer):
    parceiro = ParceiroSerializer(read_only=True)
    parceiro_id = serializers.PrimaryKeyRelatedField(
        queryset=Parceiro.objects.all(), write_only=True
    )
    status_proposta = serializers.CharField(source='get_status_proposta_display', read_only=True)
    data_analise = serializers.ReadOnlyField(source='data_analise_formatada')

    class Meta:
        model = AnalisePropostaParceria
        fields = ('id', 'observacao_analise', 'status_proposta', 'data_analise', 'parceiro', 'parceiro_id')
