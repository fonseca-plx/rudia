from rest_framework import serializers
from viagem.models import Viagem
from localizacao.serializers import CidadeResumoSerializer
from usuarios.serializers import RudieroResumoSerializer
from servicos.serializers import ServicoResumoSerializer

class ViagemListaSerializer(serializers.ModelSerializer):
    cidade_destino = CidadeResumoSerializer(read_only=True)
    total_viajantes = serializers.SerializerMethodField()
    class Meta:
        model = Viagem
        fields = [
            'id',
            'nome',
            'dias',
            'orcamento_total',
            'total_viajantes',
            'visibilidade',
            'cidade_destino'
        ]
    def get_total_viajantes(self, obj):
        return obj.viajantes_adultos + obj.viajantes_criancas