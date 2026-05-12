import shutil
import tempfile
from decimal import Decimal

from django.core.exceptions import ValidationError
from django.core.files.uploadedfile import SimpleUploadedFile
from django.db import IntegrityError, transaction
from django.test import TestCase, override_settings

from localizacao.models import Cidade, Endereco, Estado
from servicos.models import Categoria, Servico, Tag
from usuarios.models import Parceiro


class ServicoModelTest(TestCase):
	def setUp(self):
		self._media_root = tempfile.mkdtemp()
		self._media_override = override_settings(MEDIA_ROOT=self._media_root)
		self._media_override.enable()
		self.addCleanup(self._media_override.disable)
		self.addCleanup(lambda: shutil.rmtree(self._media_root, ignore_errors=True))
		self._endereco_seq = 0

		self.estado = Estado.objects.create(nome='Sao Paulo', sigla='SP')
		self.cidade = Cidade.objects.create(nome='Campinas', estado=self.estado)
		self.endereco = Endereco.objects.create(
			cep='12345678',
			logradouro='Rua Exemplo',
			numero='100',
			complemento='Ap 10'
		)
		self.categoria = Categoria.objects.create(nome='Eventos')
		self.tag = Tag.objects.create(
			nome='Casamento',
			descricao='Servicos para cerimonias',
			categoria=self.categoria
		)
		self.parceiro = Parceiro.objects.create_user(
			username='parceiro1',
			email='parceiro1@example.com',
			nome='Parceiro 1',
			password='senha123',
			cnpj='12345678000199'
		)
		self.servico = Servico.objects.create(
			nome='Buffet A',
			descricao='Descricao do servico',
			capacidade_maxima=100,
			preco_minimo=Decimal('100.00'),
			preco_maximo=Decimal('200.00'),
			imagem_capa=self._make_image_file(),
			parceiro=self.parceiro,
			categoria=self.categoria,
			cidade=self.cidade,
			endereco=self.endereco
		)
		self.servico.tags.add(self.tag)

	def _make_image_file(self, name='capa.gif'):
		image_content = (
			b'GIF87a\x01\x00\x01\x00\x80\x01\x00\x00\x00\x00'
			b'\xff\xff\xff!\xf9\x04\x01\x00\x00\x00\x00,\x00'
			b'\x00\x00\x00\x01\x00\x01\x00\x00\x02\x02D\x01\x00;'
		)
		return SimpleUploadedFile(name, image_content, content_type='image/gif')

	def _build_servico_data(self):
		self._endereco_seq += 1
		return {
			'nome': 'Buffet B',
			'descricao': 'Outra descricao',
			'capacidade_maxima': 150,
			'preco_minimo': Decimal('150.00'),
			'preco_maximo': Decimal('300.00'),
			'imagem_capa': self._make_image_file('capa_b.gif'),
			'parceiro': self.parceiro,
			'categoria': self.categoria,
			'cidade': self.cidade,
			'endereco': Endereco.objects.create(
				cep='87654321',
				logradouro='Avenida Central',
				numero=str(200 + self._endereco_seq)
			),
		}

	def test_default_fields(self):
		self.assertFalse(self.servico.ativo)
		self.assertIsNone(self.servico.data_admissao)
		self.assertIsNotNone(self.servico.data_atualizacao)

	def test_data_atualizacao_is_updated_on_save(self):
		original = self.servico.data_atualizacao
		self.servico.descricao = 'Descricao atualizada'
		self.servico.save()
		self.servico.refresh_from_db()
		self.assertGreaterEqual(self.servico.data_atualizacao, original)

	def test_string_representation(self):
		esperado = f'Buffet A - @{self.parceiro.username} - Ativo: NÃO'
		self.assertEqual(str(self.servico), esperado)

	def test_required_fields_validation(self):
		required_fields = [
			'nome',
			'descricao',
			'preco_minimo',
			'preco_maximo',
			'imagem_capa',
			'parceiro',
			'categoria',
			'cidade',
			'endereco',
		]
		for field in required_fields:
			with self.subTest(field=field):
				data = self._build_servico_data()
				data[field] = None
				servico = Servico(**data)
				with self.assertRaises(ValidationError):
					servico.full_clean()

	def test_capacidade_maxima_negative_is_invalid(self):
		data = self._build_servico_data()
		data['capacidade_maxima'] = -1
		servico = Servico(**data)
		with self.assertRaises(ValidationError):
			servico.full_clean()

	def test_unique_constraint_nome_parceiro(self):
		data = self._build_servico_data()
		data['nome'] = self.servico.nome
		data['parceiro'] = self.parceiro
		servico = Servico(**data)
		with transaction.atomic():
			with self.assertRaises(IntegrityError):
				servico.save()

	def test_relationships_and_related_names(self):
		self.assertEqual(self.servico.parceiro, self.parceiro)
		self.assertEqual(self.servico.categoria, self.categoria)
		self.assertEqual(self.servico.cidade, self.cidade)
		self.assertEqual(self.servico.endereco, self.endereco)
		self.assertIn(self.servico, self.parceiro.servicos.all())
		self.assertIn(self.servico, self.categoria.servicos.all())
		self.assertIn(self.servico, self.cidade.servicos.all())
		self.assertIn(self.servico, self.tag.servicos.all())
		self.assertEqual(self.endereco.servico, self.servico)

	def test_tags_many_to_many_add_remove(self):
		tag_extra = Tag.objects.create(
			nome='Festa',
			descricao='Servicos para festas',
			categoria=self.categoria
		)
		self.servico.tags.add(tag_extra)
		self.assertIn(tag_extra, self.servico.tags.all())
		self.servico.tags.remove(tag_extra)
		self.assertNotIn(tag_extra, self.servico.tags.all())

	def test_cascade_delete_related_objects(self):
		servico_id = self.servico.id
		self.endereco.delete()
		self.assertFalse(Servico.objects.filter(id=servico_id).exists())

		servico = Servico.objects.create(
			nome='Buffet C',
			descricao='Descricao',
			preco_minimo=Decimal('80.00'),
			preco_maximo=Decimal('120.00'),
			imagem_capa=self._make_image_file('capa_c.gif'),
			parceiro=self.parceiro,
			categoria=self.categoria,
			cidade=self.cidade,
			endereco=Endereco.objects.create(
				cep='00000000',
				logradouro='Rua Nova',
				numero='10'
			),
		)
		servico.tags.add(self.tag)
		servico_id = servico.id
		self.parceiro.delete()
		self.assertFalse(Servico.objects.filter(id=servico_id).exists())

	def test_manager_and_default_ordering(self):
		servico_b = Servico.objects.create(
			nome='ZZZ',
			descricao='Descricao',
			preco_minimo=Decimal('50.00'),
			preco_maximo=Decimal('70.00'),
			imagem_capa=self._make_image_file('capa_z.gif'),
			parceiro=self.parceiro,
			categoria=self.categoria,
			cidade=self.cidade,
			endereco=Endereco.objects.create(
				cep='11111111',
				logradouro='Rua B',
				numero='20'
			),
		)
		servico_a = Servico.objects.create(
			nome='AAA',
			descricao='Descricao',
			preco_minimo=Decimal('40.00'),
			preco_maximo=Decimal('60.00'),
			imagem_capa=self._make_image_file('capa_a.gif'),
			parceiro=self.parceiro,
			categoria=self.categoria,
			cidade=self.cidade,
			endereco=Endereco.objects.create(
				cep='22222222',
				logradouro='Rua A',
				numero='30'
			),
		)
		ordered = list(Servico.objects.all())
		self.assertEqual(ordered[0], servico_a)
		self.assertEqual(ordered[1], self.servico)
		self.assertEqual(ordered[2], servico_b)

	def test_domain_rule_preco_minimo_must_be_lte_preco_maximo(self):
		data = self._build_servico_data()
		data['preco_minimo'] = Decimal('300.00')
		data['preco_maximo'] = Decimal('100.00')
		servico = Servico(**data)
		with self.assertRaises(ValidationError):
			servico.full_clean()

	def test_domain_rule_requires_at_least_one_tag(self):
		data = self._build_servico_data()
		servico = Servico.objects.create(**data)
		with self.assertRaises(ValidationError):
			servico.full_clean()

	def test_domain_rule_ativo_requires_data_admissao(self):
		data = self._build_servico_data()
		data['ativo'] = True
		servico = Servico(**data)
		with self.assertRaises(ValidationError):
			servico.full_clean()
