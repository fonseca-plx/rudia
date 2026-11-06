from datetime import date

from rest_framework import serializers

from usuarios.models import Rudiero
from usuarios.serializers.usuario import (
    COMMON_USER_FIELDS,
    UsuarioDetalheBaseSerializer,
    UsuarioRegistroBaseSerializer,
)


class RudieroRegistroSerializer(UsuarioRegistroBaseSerializer):
    """Serializer para registro de Rudieros (auto-cadastro)"""
    class Meta:
        model = Rudiero
        fields = [
            'id',
            *COMMON_USER_FIELDS,
            'password',
            'password_confirm',
            'data_nascimento',
            'genero',
        ]
        read_only_fields = ['id']
        extra_kwargs = {
            'email': {'required': True},
            'nome': {'required': True},
            'data_nascimento': {'required': True},
        }

    def validate_email(self, value):
        if Rudiero.objects.filter(email=value).exists():
            raise serializers.ValidationError("Este email já está em uso.")
        return value

    def validate_data_nascimento(self, value):
        idade_minima = 13
        today = date.today()
        idade = today.year - value.year - ((today.month, today.day) < (value.month, value.day))

        if idade < idade_minima:
            raise serializers.ValidationError(
                f"Você deve ter no mínimo {idade_minima} anos para se cadastrar."
            )
        return value

class RudieroDetalheSerializer(UsuarioDetalheBaseSerializer):
    """Serializer para visualização de detalhes do Rudiero"""
    genero_display = serializers.CharField(
        source='get_genero_display',
        read_only=True
    )
    class Meta:
        model = Rudiero
        fields = [
            'id',
            *COMMON_USER_FIELDS,
            'data_nascimento',
            'genero',
            'genero_display',
            'date_joined',
            'last_login',
        ]
        read_only_fields = ['id', 'date_joined', 'last_login']

class RudieroResumoSerializer(serializers.ModelSerializer):
    """Serializer resumido de Rudiero (para uso em nested serializers)"""

    class Meta:
        model = Rudiero
        fields = ['id', 'username', 'nome', 'email']
        read_only_fields = ['id']
