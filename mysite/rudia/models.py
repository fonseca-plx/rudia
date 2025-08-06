from django.db import models
from datetime import date
from django.core.exceptions import ValidationError
from django.contrib.auth.models import User
from typing import Optional
from decimal import Decimal

''' Importações das Classes de Validação de Modelo '''
from .validacoes_modelos.enumerates_modelos import SexoChoices, StatusAprovacaoChoices, DiaSemanaChoices
from .validacoes_modelos.validacoes_usuario import ValidacaoUsuario
from .validacoes_modelos.validacoes_servico import ValidacaoServico, ValidacaoHorario, ValidacaoImagemServico
from .validacoes_modelos.validacoes_cidade_estado import ValidacaoCidade, ValidacaoEstado
from .validacoes_modelos.validacoes_categoria_tag import ValidacaoCategoria, ValidacaoTag
from .validacoes_modelos.validacoes_endereco import ValidacaoEndereco
from .validacoes_modelos.validacoes_localidade import ValidacaoLocalidade, ValidacaoImagemLocalidade
from .validacoes_modelos.validacoes_roteiro import ValidacaoRoteiro

# Modelos da Aplicação Rudiá
'''
Sobrescrever o full_clean() e executar apenas o clean() para obter total controle sobre as validações
ATENÇÃO!
Fazendo isso todas as validações feitas pelo django como Unique seram de total responsabilidade das funções do clean()
'''

class Usuario(User):
    nome = models.CharField(max_length=150)
    telefone = models.CharField(max_length=11, blank=True, null=True, unique=True)
    foto_perfil = models.ImageField(upload_to='fotos_perfil/', blank=True, null=True)

    ''' Algumas Propriedades para Auxiliar no Manuseio do Usuário '''
    @property
    def is_rudiero(self) -> bool:
        return hasattr(self, 'rudiero')
    
    @property
    def is_parceiro(self) -> bool:
        return hasattr(self, 'parceiro')
    
    @property
    def telefone_formatado(self) -> Optional[str]:
        return f"({self.telefone[:2]}) {self.telefone[2:7]}-{self.telefone[7:]}" if self.telefone else None

    def clean(self):
        errors = {}

        self.username = ValidacaoUsuario.validar_username(self.username, errors, self.id)
        self.nome = ValidacaoUsuario.validar_nome(self.nome, errors)
        self.email = ValidacaoUsuario.validar_email(self.email, errors, self.id)
        self.password = ValidacaoUsuario.validar_senha(self.password, errors)
        self.telefone = ValidacaoUsuario.validar_telefone(self.telefone, errors, self.id)
        ValidacaoUsuario.validar_foto_perfil(self.foto_perfil, errors)

        if errors:
            raise ValidationError(errors)
    
    def full_clean(self, exclude=None, validate_unique=True):
        self.clean()
    
    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return f'@{self.username}'

    class Meta:
        verbose_name = 'Usuário'
        verbose_name_plural = 'Usuários'
        ordering = ['username']
    
class Administrador(User):
    nome = models.CharField(max_length=150)
    telefone = models.CharField(max_length=11, blank=True, null=True, unique=True)
    sexo = models.CharField(max_length=10, choices=SexoChoices.choices, blank=True, null=True)
    data_nascimento = models.DateField(blank=True, null=True)
    foto_perfil = models.ImageField(upload_to='fotos_perfil/', blank=True, null=True)

    ''' Algumas Propriedades para Auxiliar no Manuseio do Administrador '''
    @property
    def telefone_formatado(self) -> Optional[str]:
        return f"({self.telefone[:2]}) {self.telefone[2:7]}-{self.telefone[7:]}" if self.telefone else None

    @property
    def idade(self) -> Optional[int]:
        if self.data_nascimento:
            today = date.today()
            return today.year - self.data_nascimento.year - ((today.month, today.day) < (self.data_nascimento.month, self.data_nascimento.day))
        return None

    def clean(self):
        errors = {}

        self.username = ValidacaoUsuario.validar_username(self.username, errors, self.id)
        self.nome = ValidacaoUsuario.validar_nome(self.nome, errors)
        self.email = ValidacaoUsuario.validar_email(self.email, errors, self.id)
        self.password = ValidacaoUsuario.validar_senha(self.password, errors)
        self.telefone = ValidacaoUsuario.validar_telefone(self.telefone, errors, self.id)
        ValidacaoUsuario.validar_sexo(self.sexo, errors)
        ValidacaoUsuario.validar_data_nascimento(self.data_nascimento, errors)
        ValidacaoUsuario.validar_foto_perfil(self.foto_perfil, errors)

        if errors:
            raise ValidationError(errors)
    
    def full_clean(self, exclude=None, validate_unique=True):
        self.clean()
    
    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.username

    class Meta:
        verbose_name = 'Administrador'
        verbose_name_plural = 'Administradores'
        ordering = ['username']

class Estado(models.Model):
    nome_estado = models.CharField(max_length=25, unique=True)
    sigla_estado = models.CharField(max_length=2, unique=True)

    ''' Algumas Propriedades para Auxiliar no Manuseio do Estado '''
    @property
    def estado_formatado(self) -> str:
        return f"{self.nome_estado} - {self.sigla_estado}"
    
    def clean(self):
        errors = {}

        self.nome_estado, self.sigla_estado = ValidacaoEstado.validar_par_nome_sigla(self.nome_estado, self.sigla_estado, errors, self.id)

        if errors:
            raise ValidationError(errors)
    
    def full_clean(self, exclude=None, validate_unique=True):
        self.clean()
    
    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)
    
    def __str__(self):
        return f"{self.nome_estado} - {self.sigla_estado}"

    class Meta:
        verbose_name = 'Estado'
        verbose_name_plural = 'Estados'
        ordering = ['nome_estado', 'sigla_estado']

class Cidade(models.Model):
    nome_cidade = models.CharField(max_length=50)
    estado = models.ForeignKey(Estado, on_delete=models.CASCADE, related_name='cidades')

    ''' Algumas Propriedades para Auxiliar no Manuseio da Cidade '''
    @property
    def cidade_formatada(self) -> str:
        return f"{self.nome_cidade}/{self.estado.sigla_estado}"

    def clean(self):
        errors = {}
        
        self.nome_cidade = ValidacaoCidade.validar_nome_cidade(self.nome_cidade, getattr(self, 'estado', None), errors, self.id)

        if errors:
            raise ValidationError(errors)
    
    def full_clean(self, exclude=None, validate_unique=True):
        self.clean()

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.nome_cidade} - {self.estado.sigla_estado}"
    
    class Meta:
        constraints = [models.UniqueConstraint(fields=['nome_cidade', 'estado'], name='unique_cidade_estado')]
        verbose_name = 'Cidade'
        verbose_name_plural = 'Cidades'
        ordering = ['nome_cidade', 'estado__sigla_estado']

class Rudiero(models.Model):
    data_nascimento = models.DateField(blank=True, null=True)
    sexo = models.CharField(max_length=10, choices=SexoChoices.choices, blank=True, null=True)
    usuario = models.OneToOneField(Usuario, on_delete=models.CASCADE, related_name='rudiero')

    ''' Algumas Propriedades para Auxiliar no Manuseio do Rudiero '''
    @property
    def idade(self) -> Optional[int]:
        if self.data_nascimento:
            today = date.today()
            return today.year - self.data_nascimento.year - ((today.month, today.day) < (self.data_nascimento.month, self.data_nascimento.day))
        return None

    def clean(self):
        errors = {}
        
        ValidacaoUsuario.validar_data_nascimento(self.data_nascimento, errors)
        ValidacaoUsuario.validar_sexo(self.sexo, errors)
        ValidacaoUsuario.validar_usuario(getattr(self, 'usuario', None), errors, self)
        
        if errors:
            raise ValidationError(errors)
    
    def full_clean(self, exclude=None, validate_unique=True):
        self.clean()

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.usuario.username
    
    class Meta:
        verbose_name = 'Rudiero'
        verbose_name_plural = 'Rudieros'
        ordering = ['usuario__username']

class Parceiro(models.Model):
    status_parceria = models.CharField(max_length=20, choices=StatusAprovacaoChoices.choices, default='Em Análise')
    observacao_status_parceria = models.TextField(blank=True, null=True)
    cidade = models.ForeignKey(Cidade, on_delete=models.CASCADE, related_name='parceiros')
    usuario = models.OneToOneField(Usuario, on_delete=models.CASCADE, related_name='parceiro')

    def clean(self):
        errors = {}

        self.observacao_status_parceria = ValidacaoUsuario.validar_observacao_status_parceria(self.observacao_status_parceria, self.status_parceria, errors)
        ValidacaoCidade.validar_cidade(getattr(self, 'cidade', None), errors)
        ValidacaoUsuario.validar_usuario(getattr(self, 'usuario', None), errors, self)

        if errors:
            raise ValidationError(errors)
    
    def full_clean(self, exclude=None, validate_unique=True):
        self.clean()
    
    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.usuario.username
    
    class Meta:
        verbose_name = 'Parceiro'
        verbose_name_plural = 'Parceiros'
        ordering = ['usuario__username']

class Categoria(models.Model):
    nome_categoria = models.CharField(max_length=20, unique=True)

    def clean(self):
        errors = {}
        
        self.nome_categoria = ValidacaoCategoria.validar_nome_categoria(self.nome_categoria, errors, self.id)

        if errors:
            raise ValidationError(errors)
    
    def full_clean(self, exclude=None, validate_unique=True):
        self.clean()
    
    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nome_categoria
    
    class Meta:
        verbose_name = 'Categoria'
        verbose_name_plural = 'Categorias'
        ordering = ['nome_categoria']

class Tag(models.Model):
    nome_tag = models.CharField(max_length=20)
    categoria = models.ForeignKey(Categoria, on_delete=models.CASCADE, related_name='tags')

    def clean(self):
        errors = {}
        
        self.nome_tag = ValidacaoTag.validar_nome_tag(self.nome_tag, getattr(self, 'categoria', None), errors, self.id)

        if errors:
            raise ValidationError(errors)
    
    def full_clean(self, exclude=None, validate_unique=True):
        self.clean()

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nome_tag
    
    class Meta:
        constraints = [models.UniqueConstraint(fields=['nome_tag', 'categoria'], name='unique_tag_categoria')]
        verbose_name = 'Tag'
        verbose_name_plural = 'Tags'
        ordering = ['nome_tag']

class Endereco(models.Model):
    cep = models.CharField(max_length=8)
    logradouro = models.CharField(max_length=255)
    numero = models.CharField(max_length=10)
    complemento = models.CharField(max_length=50, blank=True, null=True)

    ''' Algumas Propriedades para Auxiliar no Manuseio do Serviço '''
    @property
    def cep_formatado(self) -> str:
        return f"{self.cep[:5]}-{self.cep[5:]}"
    
    @property
    def endereco_formatado(self) -> str:
        return f"{self.logradouro}, {self.numero}"

    def clean(self):
        errors ={}

        self.cep = ValidacaoEndereco.validar_cep(self.cep, errors)
        self.logradouro, self.numero = ValidacaoEndereco.validar_logradouro(self.logradouro, self.numero, errors, self.id)
        self.complemento = ValidacaoEndereco.validar_complemento(self.complemento, errors)

        if errors:
            raise ValidationError(errors)
    
    def full_clean(self, exclude=None, validate_unique=True):
        self.clean()
    
    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.logradouro}, {self.numero}"
    
    class Meta:
        constraints = [models.UniqueConstraint(fields=['logradouro', 'numero'], name='unique_logradouro_numero')]
        verbose_name = 'Endereço'
        verbose_name_plural = 'Endereços'
        ordering = ['logradouro', 'numero']

class Servico(models.Model):
    cnpj = models.CharField(max_length=14, unique=True)
    nome_servico = models.CharField(max_length=100)
    descricao_servico = models.TextField()
    codigo_servico = models.CharField(max_length=11, unique=True)
    capacidade = models.PositiveIntegerField(blank=True, null=True)
    preco_minimo = models.DecimalField(max_digits=10, decimal_places=2)
    preco_maximo = models.DecimalField(max_digits=10, decimal_places=2)
    status_servico = models.CharField(max_length=20, choices=StatusAprovacaoChoices.choices, default='Em_Analise')
    observacao_status_servico = models.TextField(blank=True, null=True)
    endereco = models.ForeignKey(Endereco, on_delete=models.CASCADE, related_name='servicos')
    cidade = models.ForeignKey(Cidade, on_delete=models.CASCADE, related_name='servicos')
    parceiro = models.ForeignKey(Parceiro, on_delete=models.CASCADE, related_name='servicos')
    categoria = models.ForeignKey(Categoria, on_delete=models.CASCADE, related_name='servicos')
    tags = models.ManyToManyField(Tag, related_name='servicos')
    
    ''' Algumas Propriedades para Auxiliar no Manuseio do Serviço '''
    @property
    def cnpj_formatado(self) -> str:
        return f"{self.cnpj[:2]}.{self.cnpj[2:5]}.{self.cnpj[5:8]}/{self.cnpj[8:12]}-{self.cnpj[12:]}"

    @property
    def preco_minimo_formatado(self) -> str:
        return f"R$ {self.preco_minimo:.2f}"

    @property
    def preco_maximo_formatado(self) -> str:
        return f"R$ {self.preco_maximo:.2f}"

    @property
    def preco_medio(self) -> Decimal:
        return (self.preco_minimo + self.preco_maximo) / Decimal(2)

    @property
    def preco_medio_formatado(self) -> str:
        return f"R$ {self.preco_medio:.2f}"

    @property
    def imagem_capa(self):
        return self.imagens.first()

    def clean(self):
        errors = {}
        
        self.cnpj = ValidacaoServico.validar_cnpj(self.cnpj, errors, self.id)
        self.nome_servico = ValidacaoServico.validar_nome_servico(self.nome_servico, errors)
        self.descricao_servico = ValidacaoServico.validar_descricao_servico(self.descricao_servico, errors)
        self.codigo_servico = ValidacaoServico.validar_codigo_servico(self.codigo_servico, errors, self.id)
        ValidacaoServico.validar_capacidade_servico(self.capacidade, errors)
        ValidacaoServico.validar_preco_servico(self.preco_minimo, self.preco_maximo, errors)
        self.observacao_status_servico = ValidacaoServico.validar_observacao_status_servico(self.observacao_status_servico, self.status_servico, errors)
        ValidacaoEndereco.validar_endereco(getattr(self, 'endereco', None), errors)
        ValidacaoCidade.validar_cidade(getattr(self, 'cidade', None), errors)
        ValidacaoUsuario.validar_parceiro(getattr(self, 'parceiro', None), errors)
        ValidacaoCategoria.validar_categoria(getattr(self, 'categoria', None), errors)

        if errors:
            raise ValidationError(errors)
    
    def full_clean(self, exclude=None, validate_unique=True):
        self.clean()

    def save(self, *args, **kwargs):    
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nome_servico
    
    class Meta:
        verbose_name = 'Serviço'
        verbose_name_plural = 'Serviços'
        ordering = ['nome_servico']

class Horario(models.Model):
    dia_semana = models.CharField(max_length=20, choices=DiaSemanaChoices.choices)
    hora_inicio = models.TimeField()
    hora_fim = models.TimeField()
    servico = models.ForeignKey(Servico, on_delete=models.CASCADE, related_name='horarios')

    ''' Algumas Propriedades para Auxiliar no Manuseio do Horário '''
    @property
    def horario_formatado(self) -> str:
        return f"{self.hora_inicio.strftime('%H:%M')} - {self.hora_fim.strftime('%H:%M')}"

    def clean(self):
        errors = {}
        
        ValidacaoHorario.validar_dia_semana(self.dia_semana, errors)
        ValidacaoHorario.validar_hora_inicio_fim(self.hora_inicio, self.hora_fim, errors)
        ValidacaoServico.validar_servico(getattr(self, 'servico', None), errors)

        if errors:
            raise ValidationError(errors)
    
    def full_clean(self, exclude=None, validate_unique=True):
        self.clean()
    
    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.dia_semana} {self.hora_inicio} - {self.hora_fim} ({self.servico.nome_servico})"
    
    class Meta:
        verbose_name = 'Horário'
        verbose_name_plural = 'Horários'
        ordering = ['dia_semana', 'hora_inicio']

class ImagemServico(models.Model):
    imagem_servico = models.ImageField(upload_to='imagens_servico/')
    data_upload = models.DateTimeField(auto_now_add=True)
    servico = models.ForeignKey(Servico, on_delete=models.CASCADE, related_name='imagens')

    ''' Algumas Propriedades para Auxiliar no Manuseio da Imagem do Serviço '''
    @property
    def imagem_servico_url(self) -> Optional[str]:
        if self.imagem_servico:
            return self.imagem_servico.url
        return None
    
    @property
    def data_upload_formatada(self) -> str:
        return self.data_upload.strftime('%d/%m/%Y - %H:%M:%S')

    def clean(self):
        errors = {}
        
        ValidacaoImagemServico.validar_imagem_servico(self.imagem_servico, errors)
        ValidacaoServico.validar_servico(getattr(self, 'servico', None), errors)

        if errors:
            raise ValidationError(errors)
    
    def full_clean(self, exclude=None, validate_unique=True):
        self.clean()

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Imagem de {self.servico.nome_servico}"
    
    class Meta:
        verbose_name = 'Imagem de Serviço'
        verbose_name_plural = 'Imagens de Serviço'
        ordering = ['servico__nome_servico']

class Localidade(models.Model):
    nome_localidade = models.CharField(max_length=100, unique=True)
    descricao_localidade = models.TextField()
    cidade = models.ForeignKey(Cidade, on_delete=models.CASCADE, related_name='localidades')

    def clean(self):
        errors = {}
        
        self.nome_localidade = ValidacaoLocalidade.validar_nome_localidade(self.nome_localidade, errors)
        self.descricao_localidade = ValidacaoLocalidade.validar_descricao_localidade(self.descricao_localidade, errors)
        ValidacaoCidade.validar_cidade(getattr(self, 'cidade', None), errors)

        if errors:
            raise ValidationError(errors)
    
    def full_clean(self, exclude=None, validate_unique=True):
        self.clean()

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nome_localidade
    
    class Meta:
        verbose_name = 'Localidade'
        verbose_name_plural = 'Localidades'
        ordering = ['nome_localidade']

class ImagemLocalidade(models.Model):
    imagem_localidade = models.ImageField(upload_to='imagens_localidade/')
    data_upload = models.DateTimeField(auto_now_add=True)
    localidade = models.ForeignKey(Localidade, on_delete=models.CASCADE, related_name='imagens')

    ''' Algumas Propriedades para Auxiliar no Manuseio da Imagem da Localidade '''
    @property
    def imagem_localidade_url(self) -> Optional[str]:
        if self.imagem_localidade:
            return self.imagem_localidade.url
        return None
    
    @property
    def data_upload_formatada(self) -> str:
        return self.data_upload.strftime('%d/%m/%Y - %H:%M:%S')

    def clean(self):
        errors = {}
        
        ValidacaoImagemLocalidade.validar_imagem_localidade(self.imagem_localidade, errors)
        ValidacaoLocalidade.validar_localidade(getattr(self, 'localidade', None), errors)

        if errors:
            raise ValidationError(errors)
    
    def full_clean(self, exclude=None, validate_unique=True):
        self.clean()

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Imagem de {self.localidade.nome_localidade}"
    
    class Meta:
        verbose_name = 'Imagem de Localidade'
        verbose_name_plural = 'Imagens de Localidade'
        ordering = ['localidade__nome_localidade']

class Roteiro(models.Model):
    nome_roteiro = models.CharField(max_length=100)
    descricao_roteiro = models.TextField()
    orcamento = models.DecimalField(max_digits=10, decimal_places=2)
    quantidade_pessoas = models.PositiveIntegerField()
    quantidade_dias = models.PositiveIntegerField()
    visibilidade = models.BooleanField(default=True)
    data_criacao = models.DateTimeField(auto_now_add=True)
    rudiero = models.ForeignKey(Rudiero, on_delete=models.CASCADE, related_name='roteiros')
    localidade = models.ForeignKey(Localidade, on_delete=models.CASCADE, related_name='roteiros')
    servicos = models.ManyToManyField(Servico, related_name='roteiros')

    ''' Algumas Propriedades para Auxiliar no Manuseio do Roteiro '''
    @property
    def orcamento_formatado(self) -> str:
        return f"R$ {self.orcamento:.2f}"
    
    @property
    def visibilidade_roteiro(self) -> str:
        return "Público" if self.visibilidade else "Privado"
    
    @property
    def data_criacao_formatada(self) -> str:
        return self.data_criacao.strftime('%d/%m/%Y - %H:%M:%S')

    def clean(self):
        errors = {}
        
        self.nome_roteiro = ValidacaoRoteiro.validar_nome_roteiro(self.nome_roteiro, errors)
        self.descricao_roteiro = ValidacaoRoteiro.validar_descricao_roteiro(self.descricao_roteiro, errors)
        ValidacaoRoteiro.validar_orcamento_roteiro(self.orcamento, errors)
        ValidacaoRoteiro.validar_quantidade_pessoas(self.quantidade_pessoas, errors)
        ValidacaoRoteiro.validar_quantidade_dias(self.quantidade_dias, errors)
        ValidacaoRoteiro.validar_visibilidade(self.visibilidade, errors)
        ValidacaoUsuario.validar_rudiero(getattr(self, 'rudiero', None), errors)
        ValidacaoLocalidade.validar_localidade(getattr(self, 'localidade', None), errors)

        if errors:
            raise ValidationError(errors)
    
    def full_clean(self, exclude=None, validate_unique=True):
        self.clean()
    
    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nome_roteiro
    
    class Meta:
        verbose_name = 'Roteiro'
        verbose_name_plural = 'Roteiros'
        ordering = ['nome_roteiro']
