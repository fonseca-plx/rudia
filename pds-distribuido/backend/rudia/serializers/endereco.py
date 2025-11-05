from rest_framework import serializers
from rudia.models import Endereco

class EnderecoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Endereco
        fields = ('id', 'cep', 'logradouro', 'numero', 'complemento')
