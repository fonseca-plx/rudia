from rest_framework import serializers
from rudia.models import Roteiro, Rudiero, Cidade, Servico
from .rudiero import RudieroSerializer
from .cidade_simples import CidadeSimplesSerializer
from .servico_roteiro import ServicoRoteiroSerializer

class RoteiroCompletoSerializer(serializers.ModelSerializer):
    """Serializer completo para criação e visualização de roteiros"""
    data_partida = serializers.DateField(write_only=True)
    data_partida_formatada = serializers.ReadOnlyField()
    data_retorno = serializers.DateField(write_only=True)
    data_retorno_formatada = serializers.ReadOnlyField()
    orcamento_total = serializers.DecimalField(write_only=True, max_digits=10, decimal_places=2)
    orcamento_total_formatado = serializers.ReadOnlyField()
    visibilidade = serializers.CharField(source='get_visibilidade_display', read_only=True)
    data_criacao = serializers.ReadOnlyField(source='data_criacao_formatada')
    rudiero = RudieroSerializer(read_only=True)
    rudiero_id = serializers.PrimaryKeyRelatedField(
        queryset=Rudiero.objects.all(), 
        write_only=True,
        source='rudiero'
    )
    cidade_destino = CidadeSimplesSerializer(read_only=True)
    cidade_destino_id = serializers.PrimaryKeyRelatedField(
        queryset=Cidade.objects.all(), 
        write_only=True,
        source='cidade_destino'
    )
    servicos = ServicoRoteiroSerializer(many=True, read_only=True)
    servicos_ids = serializers.PrimaryKeyRelatedField(
        many=True,
        queryset=Servico.objects.all(),
        write_only=True,
        source='servicos'
    )

    class Meta:
        model = Roteiro
        fields = (
            'id', 'nome', 'descricao', 
            'data_partida', 'data_partida_formatada', 
            'data_retorno', 'data_retorno_formatada', 
            'orcamento_total', 'orcamento_total_formatado', 
            'viajantes', 'visibilidade', 'data_criacao', 
            'rudiero', 'rudiero_id', 
            'cidade_destino', 'cidade_destino_id', 
            'servicos', 'servicos_ids'
        )
