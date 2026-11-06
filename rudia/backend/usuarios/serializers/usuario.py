from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers

from usuarios.models import Usuario

COMMON_USER_FIELDS = [
    'username',
    'email',
    'nome',
    'telefone',
    'foto_perfil',
    'url_instagram',
    'url_facebook',
    'url_x',
    'url_tiktok',
]


class UsuarioRegistroBaseSerializer(serializers.ModelSerializer):
    password = serializers.CharField(
        write_only=True,
        required=True,
        validators=[validate_password],
        style={'input_type': 'password'}
    )
    password_confirm = serializers.CharField(
        write_only=True,
        required=True,
        style={'input_type': 'password'}
    )

    def validate(self, attrs):
        if attrs['password'] != attrs['password_confirm']:
            raise serializers.ValidationError({
                'password_confirm': 'As senhas não coincidem.'
            })
        return attrs

    def create(self, validated_data):
        validated_data.pop('password_confirm')
        password = validated_data.pop('password')
        return self.Meta.model.objects.create_user(
            password=password,
            **validated_data
        )


class UsuarioDetalheBaseSerializer(serializers.ModelSerializer):
    foto_perfil = serializers.SerializerMethodField(read_only=True)

    def get_foto_perfil(self, obj):
        request = self.context.get('request')
        if obj.foto_perfil and request:
            return request.build_absolute_uri(obj.foto_perfil.url)
        return None


class UsuarioRegistroSerializer(UsuarioRegistroBaseSerializer):
    """Serializer para registro de usuários (Administrador ou Moderador)"""
    class Meta:
        model = Usuario
        fields = [
            'id',
            *COMMON_USER_FIELDS,
            'password',
            'password_confirm',
            'tipo_usuario',
        ]
        read_only_fields = ['id']
        extra_kwargs = {
            'email': {'required': True},
            'nome': {'required': True},
            'tipo_usuario': {
                'required': True,
                'help_text': 'Tipo de usuário: MODERADOR ou ADMINISTRADOR'
            }
        }

    def validate_email(self, value):
        if Usuario.objects.filter(email=value).exists():
            raise serializers.ValidationError("Este email já está em uso.")
        return value

    def validate_tipo_usuario(self, value):
        """Valida que apenas MODERADOR ou ADMINISTRADOR podem ser criados por este serializer"""
        if value not in [Usuario.TipoUsuario.MODERADOR, Usuario.TipoUsuario.ADMINISTRADOR]:
            raise serializers.ValidationError(
                "Este endpoint só permite criar usuários do tipo MODERADOR ou ADMINISTRADOR."
            )
        return value

class UsuarioDetalheSerializer(UsuarioDetalheBaseSerializer):
    """Serializer para visualização de detalhes do usuário"""
    tipo_usuario_display = serializers.CharField(
        source='get_tipo_usuario_display',
        read_only=True
    )
    class Meta:
        model = Usuario
        fields = [
            'id',
            *COMMON_USER_FIELDS,
            'tipo_usuario',
            'tipo_usuario_display',
            'date_joined',
            'last_login',
        ]
        read_only_fields = ['id', 'date_joined', 'last_login', 'tipo_usuario']

class UsuarioAtualizacaoSerializer(serializers.ModelSerializer):
    """Serializer para atualização de dados do usuário (Parceiro/Rudiero)"""
    class Meta:
        model = Usuario
        fields = [
            'telefone',
            'foto_perfil',
            'url_instagram',
            'url_facebook',
            'url_x',
            'url_tiktok',
        ]
