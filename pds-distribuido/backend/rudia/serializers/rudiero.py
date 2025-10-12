from rest_framework import serializers
from rudia.models import Rudiero

class RudieroSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    telefone_formatado = serializers.ReadOnlyField()
    foto_perfil = serializers.ImageField(write_only=True, required=False, allow_null=True)
    url_foto_perfil = serializers.SerializerMethodField()
    url_instagram = serializers.URLField(required=False, allow_null=True)
    url_facebook = serializers.URLField(required=False, allow_null=True)
    url_x = serializers.URLField(required=False, allow_null=True)
    url_tiktok = serializers.URLField(required=False, allow_null=True)
    data_nascimento = serializers.DateField(write_only=True)
    data_nascimento_formatada = serializers.ReadOnlyField()
    idade = serializers.ReadOnlyField()
    genero = serializers.CharField(source='get_genero_display', read_only=True)
    genero_id = serializers.ChoiceField(
        choices=Rudiero.Genero.choices,
        write_only=True,
        source='genero'
    )

    class Meta:
        model = Rudiero
        fields = ['id', 'username', 'nome', 'email', 'password', 'telefone', 'telefone_formatado', 'foto_perfil', 'url_foto_perfil', 'url_instagram', 'url_facebook', 'url_x', 'url_tiktok', 'data_nascimento', 'data_nascimento_formatada', 'idade', 'genero', 'genero_id']
    
    def get_url_foto_perfil(self, obj):
        return obj.foto_perfil.url if obj.foto_perfil else 'Nenhuma Imagem Vinculada'
