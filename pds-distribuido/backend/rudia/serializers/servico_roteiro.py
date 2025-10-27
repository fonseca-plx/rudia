from rest_framework import serializers
from rudia.models import Servico
from .categoria import CategoriaSerializer
from .cidade_simples import CidadeSimplesSerializer
from .endereco import EnderecoSerializer
from .tag import TagSerializer
from django.db.models import Avg

class ServicoRoteiroSerializer(serializers.ModelSerializer):
    """Serializer para serviços dentro de roteiros"""
    preco_minimo_formatado = serializers.ReadOnlyField()
    preco_maximo_formatado = serializers.ReadOnlyField()
    preco_medio = serializers.ReadOnlyField(source='preco_medio_formatado')
    exibir_ativo = serializers.ReadOnlyField()
    url_foto_capa = serializers.SerializerMethodField()
    categoria = CategoriaSerializer(read_only=True)
    cidade = CidadeSimplesSerializer(read_only=True)
    endereco = EnderecoSerializer(read_only=True)
    tags = TagSerializer(many=True, read_only=True)
    avaliacao = serializers.SerializerMethodField()
    
    class Meta:
        model = Servico
        fields = (
            'id', 'nome', 'descricao', 'capacidade_maxima',
            'preco_minimo_formatado', 'preco_maximo_formatado', 'preco_medio',
            'ativo', 'exibir_ativo', 'url_foto_capa', 'parceiro_id',
            'categoria', 'cidade', 'endereco', 'tags', 'avaliacao'
        )
    
    def get_url_foto_capa(self, obj):
        if obj.foto_capa:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.foto_capa.url)
            return obj.foto_capa.url
        return None
    
    def get_avaliacao(self, obj):
        """Retorna apenas id e nota média"""
        media = obj.avaliacoes.aggregate(Avg('nota'))['nota__avg']
        if media is None:
            return {'id': None, 'nota': 0.0}
        primeira_avaliacao = obj.avaliacoes.first()
        return {
            'id': primeira_avaliacao.id if primeira_avaliacao else None,
            'nota': round(media, 1)
        }
