from rest_framework import serializers
from rudia.models import Administrador

class AdministradorSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = Administrador
        fields = ('id', 'username', 'nome', 'email', 'password')
