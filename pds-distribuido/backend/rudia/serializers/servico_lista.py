from rest_framework import serializers
from rudia.models import Servico
from .avaliacao_simples import AvaliacaoSimplesSerializer
from django.db.models import Avg

class ServicoListaSerializer(serializers.ModelSerializer):
    """Serializer para listagem de serviços - GET /servico"""
    url_foto_capa = serializers.SerializerMethodField()
    avaliacao = serializers.SerializerMethodField()
    preco_medio = serializers.ReadOnlyField(source='preco_medio_formatado')
    
    class Meta:
        model = Servico
        fields = ('id', 'nome', 'url_foto_capa', 'avaliacao', 'preco_medio')
    
    def get_url_foto_capa(self, obj):
        if obj.foto_capa:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.foto_capa.url)
            return obj.foto_capa.url
        return None
    
    def get_avaliacao(self, obj):
        """Retorna a média das avaliações"""
        media = obj.avaliacoes.aggregate(Avg('nota'))['nota__avg']
        if media is None:
            return {'id': None, 'nota': 0.0}
        # Pega a primeira avaliação apenas para ter um ID de referência
        primeira_avaliacao = obj.avaliacoes.first()
        return {
            'id': primeira_avaliacao.id if primeira_avaliacao else None,
            'nota': round(media, 1)
        }
