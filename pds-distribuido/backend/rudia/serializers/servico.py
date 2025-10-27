from rest_framework import serializers
from .parceiro import ParceiroSerializer
from .categoria import CategoriaSerializer
from .cidade import CidadeSerializer
from .endereco import EnderecoSerializer
from .tag import TagSerializer
from .avaliacao_servico import AvaliacaoServicoSerializer
from rudia.models import Servico, Parceiro, Categoria, Cidade, Endereco, Tag

class ServicoSerializer(serializers.ModelSerializer):
    preco_minimo = serializers.DecimalField(write_only=True, max_digits=10, decimal_places=2)
    preco_minimo_formatado = serializers.ReadOnlyField()
    preco_maximo = serializers.DecimalField(write_only=True, max_digits=10, decimal_places=2)
    preco_maximo_formatado = serializers.ReadOnlyField()
    preco_medio = serializers.ReadOnlyField(source='preco_medio_formatado')
    exibir_ativo = serializers.ReadOnlyField()
    url_foto_capa = serializers.SerializerMethodField()
    data_admissao = serializers.ReadOnlyField(source='data_admissao_formatada')
    data_atualizacao = serializers.ReadOnlyField(source='data_atualizacao_formatada')
    avaliacoes = AvaliacaoServicoSerializer(many=True, read_only=True)
    avaliacao_media = serializers.SerializerMethodField(read_only=True)
    parceiro = ParceiroSerializer(read_only=True)
    parceiro_id = serializers.PrimaryKeyRelatedField(
        queryset=Parceiro.objects.all(), write_only=True
    )
    categoria = CategoriaSerializer(read_only=True)
    categoria_id = serializers.PrimaryKeyRelatedField(
        queryset=Categoria.objects.all(), write_only=True
    )
    cidade = CidadeSerializer(read_only=True)
    cidade_id = serializers.PrimaryKeyRelatedField(
        queryset=Cidade.objects.all(), write_only=True
    )
    endereco = EnderecoSerializer(read_only=True)
    endereco_id = serializers.PrimaryKeyRelatedField(
        queryset=Endereco.objects.all(), write_only=True
    )
    tags = TagSerializer(many=True, read_only=True)
    tags_ids = serializers.PrimaryKeyRelatedField(
        many=True,
        queryset=Tag.objects.all(),
        write_only=True,
        source='tags'
    )

    def get_avaliacao_media(self, obj):
        avaliacoes = obj.avaliacoes.all()
        if not avaliacoes.exists():
            return None
        total = sum(avaliacao.nota for avaliacao in avaliacoes)
        return round(total / avaliacoes.count(), 1)

    class Meta:
        model = Servico
        fields = ('id', 'nome', 'descricao', 'capacidade_maxima', 'preco_minimo', 'preco_minimo_formatado', 'preco_maximo', 'preco_maximo_formatado', 'preco_medio', 'ativo', 'exibir_ativo', 'url_foto_capa', 'data_admissao', 'data_atualizacao', 'avaliacoes', 'avaliacao_media', 'parceiro', 'parceiro_id', 'categoria', 'categoria_id', 'cidade', 'cidade_id', 'endereco', 'endereco_id', 'tags', 'tags_ids')
    
    def get_url_foto_capa(self, obj):
        return obj.foto_capa.url if obj.foto_capa else 'Nenhuma Imagem Vinculada'
