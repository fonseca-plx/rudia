from rest_framework import serializers
from rudia.models import Servico
from django.db.models import Avg

class ServicoListaSerializer(serializers.ModelSerializer):
    """Serializer para listagem de serviços - GET /servico"""
    imagem_capa = serializers.SerializerMethodField()
    avaliacao_geral = serializers.SerializerMethodField()
    preco_medio = serializers.ReadOnlyField()
    
    class Meta:
        model = Servico
        fields = ('id', 'nome', 'imagem_capa', 'avaliacao_geral', 'preco_medio')
    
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
