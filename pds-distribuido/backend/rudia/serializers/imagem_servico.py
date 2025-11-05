from rest_framework import serializers
from .servico_detalhe import ServicoDetalheSerializer
from rudia.models import ImagemServico, Servico

class ImagemServicoSerializer(serializers.ModelSerializer):
    caminho_imagem = serializers.ImageField(write_only=True)
    url_imagem = serializers.SerializerMethodField()
    data_inclusao = serializers.ReadOnlyField(source='data_inclusao_formatada')
    servico = ServicoDetalheSerializer(read_only=True)
    servico_id = serializers.PrimaryKeyRelatedField(
        queryset=Servico.objects.all(), write_only=True
    )

    class Meta:
        model = ImagemServico
        fields = ('id', 'caminho_imagem', 'url_imagem', 'data_inclusao', 'servico', 'servico_id')
    
    def get_url_imagem(self, obj):
        return obj.caminho_imagem.url if obj.caminho_imagem else 'Nenhuma Imagem Vinculada'
