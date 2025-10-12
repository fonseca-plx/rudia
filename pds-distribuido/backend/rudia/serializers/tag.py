from rest_framework import serializers
from .categoria import CategoriaSerializer
from rudia.models import Tag, Categoria

class TagSerializer(serializers.ModelSerializer):
    categoria = CategoriaSerializer(read_only=True)
    categoria_id = serializers.PrimaryKeyRelatedField(
        queryset=Categoria.objects.all(), write_only=True
    )

    class Meta:
        model = Tag
        fields = ('id', 'nome', 'descricao', 'categoria', 'categoria_id')
