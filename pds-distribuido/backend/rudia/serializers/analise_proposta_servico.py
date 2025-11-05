from rest_framework import serializers
from .servico_detalhe import ServicoDetalheSerializer
from rudia.models import AnalisePropostaServico, Servico

class AnalisePropostaServicoSerializer(serializers.ModelSerializer):
    servico = ServicoDetalheSerializer(read_only=True)
    servico_id = serializers.PrimaryKeyRelatedField(
        queryset=Servico.objects.all(), write_only=True
    )
    status_proposta = serializers.CharField(source='get_status_proposta_display', read_only=True)
    data_analise = serializers.ReadOnlyField(source='data_analise_formatada')

    class Meta:
        model = AnalisePropostaServico
        fields = ('id', 'observacao_analise', 'status_proposta', 'data_analise', 'servico', 'servico_id')
