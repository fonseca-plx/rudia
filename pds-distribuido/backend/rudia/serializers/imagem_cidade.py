from rest_framework import serializers
from .cidade import CidadeSerializer
from rudia.models import ImagemCidade, Cidade

class ImagemCidadeSerializer(serializers.ModelSerializer):
    caminho_imagem = serializers.ImageField(write_only=True)
    url_imagem = serializers.SerializerMethodField(read_only=True)
    data_inclusao = serializers.ReadOnlyField(source='data_inclusao_formatada')
    cidade = CidadeSerializer(read_only=True)
    cidade_id = serializers.PrimaryKeyRelatedField(
        queryset=Cidade.objects.all(), write_only=True
    )

    class Meta:
        model = ImagemCidade
        fields = ('id', 'caminho_imagem', 'url_imagem', 'data_inclusao', 'cidade', 'cidade_id')
    
    def get_url_imagem(self, obj):
        return obj.caminho_imagem.url if obj.caminho_imagem else 'Nenhuma Imagem Vinculada'
