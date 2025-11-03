from rest_framework import serializers
from rudia.models import Servico
from .categoria import CategoriaSerializer
from .cidade import CidadeSerializer
from .endereco import EnderecoSerializer
from .tag import TagSerializer
from .avaliacao_completa import AvaliacaoCompletaSerializer
from django.db.models import Avg

class ServicoDetalheSerializer(serializers.ModelSerializer):
    """Serializer para detalhes de um serviço - GET /servico/{id}"""
    avaliacao_geral = serializers.SerializerMethodField()
    preco_medio = serializers.ReadOnlyField()
    imagem_capa = serializers.SerializerMethodField()
    categoria = CategoriaSerializer(read_only=True)
    cidade = CidadeSerializer(read_only=True)
    endereco = EnderecoSerializer(read_only=True)
    tags = TagSerializer(many=True, read_only=True)
    avaliacoes = AvaliacaoCompletaSerializer(many=True, read_only=True)
    total_avaliacoes = serializers.SerializerMethodField()
    
    class Meta:
        model = Servico
        fields = (
            'id', 'nome', 'descricao', 'capacidade_maxima', 
            'preco_medio',
            'ativo', 'imagem_capa', 'parceiro_id',
            'categoria', 'cidade', 'endereco', 'tags', 'avaliacoes', 'avaliacao_geral', 'total_avaliacoes'
        )
    
    def get_imagem_capa(self, obj):
        if obj.foto_capa:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.foto_capa.url)
            return obj.foto_capa.url
        return None
    
    def get_avaliacao_geral(self, obj):
        """Retorna apenas id e nota média"""
        media = obj.avaliacoes.aggregate(Avg('nota'))['nota__avg']
        if media is None:
            return 0.0
        return round(media, 1)

    def get_total_avaliacoes(self, obj):
        return obj.avaliacoes.count()
