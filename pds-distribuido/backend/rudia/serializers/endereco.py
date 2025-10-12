from rest_framework import serializers
from rudia.models import Endereco

class EnderecoSerializer(serializers.ModelSerializer):
    cep_formatado = serializers.ReadOnlyField()
    endereco_formatado = serializers.ReadOnlyField()

    class Meta:
        model = Endereco
        fields = ('id', 'cep', 'cep_formatado', 'logradouro', 'numero', 'complemento', 'endereco_formatado')
