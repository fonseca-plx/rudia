from rest_framework import serializers
from .parceiro import ParceiroSerializer
from .categoria import CategoriaSerializer
from .cidade import CidadeSerializer
from .endereco import EnderecoSerializer
from .tag import TagSerializer
from rudia.models import Servico

class ServicoSerializer(serializers.ModelSerializer):
    preco_minimo = serializers.DecimalField(write_only=True, max_digits=10, decimal_places=2)
    preco_minimo_formatado = serializers.ReadOnlyField()
    preco_maximo = serializers.DecimalField(write_only=True, max_digits=10, decimal_places=2)
    preco_maximo_formatado = serializers.ReadOnlyField()
    preco_medio = serializers.ReadOnlyField(source='preco_medio_formatado')
    exibir_ativo = serializers.ReadOnlyField()
    url_foto_capa = serializers.SerializerMethodField()
    data_admissao_formatada = serializers.ReadOnlyField()
    data_atualizacao_formatada = serializers.ReadOnlyField()
    parceiro = ParceiroSerializer(read_only=True)
    categoria = CategoriaSerializer(read_only=True)
    cidade = CidadeSerializer(read_only=True)
    endereco = EnderecoSerializer(read_only=True)
    tag = TagSerializer(many=True, read_only=True)

    class Meta:
        model = Servico
        fields = ('id', 'nome', 'descricao', 'capacidade_maxima', 'preco_minimo', 'preco_minimo_formatado', 'preco_maximo', 'preco_maximo_formatado', 'preco_medio', 'ativo', 'exibir_ativo', 'foto_capa', 'url_foto_capa', 'data_admissao', 'data_admissao_formatada', 'data_atualizacao', 'data_atualizacao_formatada', 'parceiro', 'categoria', 'cidade', 'endereco', 'tag')
    
    def get_url_foto_perfil(self, obj):
        return obj.foto_perfil.url if obj.foto_perfil else 'Nenhuma Imagem Vinculada'
