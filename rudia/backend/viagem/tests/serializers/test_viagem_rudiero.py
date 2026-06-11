from django.test import TestCase
from viagem.serializers import ViagemListaSerializer
from viagem.models import Viagem
from usuarios.models import Rudiero
from localizacao.models import Cidade, Estado

class ViagemListaSerializerTest(TestCase):
    def setUp(self):
        self.rudiero = Rudiero.objects.create(
            nome="Maria Rudiero",
            username="mariarudiero123",        
            email="maria@exemplo.com",         
            data_nascimento="1990-01-01"
        )
        self.estado_rs = Estado.objects.create(nome="Rio Grande do Sul", sigla="RS")
        self.cidade = Cidade.objects.create(
            nome="Gramado", 
            estado=self.estado_rs 
        )
        self.viagem = Viagem.objects.create(
            rudiero=self.rudiero,
            nome="Inverno na Serra",
            dias=5,
            orcamento_total=3500.00,
            viajantes_adultos=2,
            viajantes_criancas=2,
            visibilidade="privada",
            cidade_destino=self.cidade
        )
        self.serializer = ViagemListaSerializer(instance=self.viagem)

    def test_serializer_contem_campos_esperados(self):
        data = self.serializer.data
        campos_esperados = {
            'id', 'nome', 'dias', 'orcamento_total', 
            'total_viajantes', 'visibilidade', 'cidade_destino'
        }
        self.assertEqual(set(data.keys()), campos_esperados)

    def test_calculo_total_viajantes(self):
        data = self.serializer.data
        self.assertEqual(data['total_viajantes'], 4)

    def test_serializacao_aninhada_cidade_destino(self):
        data = self.serializer.data
        self.assertIsInstance(data['cidade_destino'], dict)
        self.assertEqual(data['cidade_destino']['nome'], "Gramado")