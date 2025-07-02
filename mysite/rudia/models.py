from django.db import models
from django.contrib.auth.models import User
from django.utils import timezone

# Modelos da Aplicação Rudiá
class Usuario(User):
    nome = models.CharField(max_length=100)
    telefone = models.CharField(max_length=11, blank=True, null=True)
    foto_perfil = models.ImageField(upload_to='fotos_perfil/', blank=True, null=True)

    def __str__(self):
        return self.username

    class Meta:
        verbose_name = 'Usuário'
        verbose_name_plural = 'Usuários'
        ordering = ['username']
    
class Administrador(User):
    nome = models.CharField(max_length=100)
    telefone = models.CharField(max_length=11, blank=True, null=True)
    sexo = models.CharField(max_length=10, choices=[('M', 'Masculino'), ('F', 'Feminino')], blank=True, null=True)
    data_nascimento = models.DateField(blank=True, null=True)
    foto_perfil = models.ImageField(upload_to='fotos_perfil/', blank=True, null=True)

    def __str__(self):
        return self.username

    class Meta:
        verbose_name = 'Administrador'
        verbose_name_plural = 'Administradores'
        ordering = ['username']


class Cidade_Estado(models.Model):
    cidade = models.CharField(max_length=50)
    estado = models.CharField(max_length=2)

    def __str__(self):
        return f"{self.cidade} - {self.estado}"
    
    class Meta:
        verbose_name = 'Cidade/Estado'
        verbose_name_plural = 'Cidades/Estados'
        ordering = ['cidade']

class Rudiero(models.Model):
    data_nascimento = models.DateField(blank=True, null=True)
    sexo = models.CharField(max_length=10, choices=[('M', 'Masculino'), ('F', 'Feminino')], blank=True, null=True)
    usuario = models.OneToOneField(Usuario, on_delete=models.CASCADE, related_name='rudiero')

    def __str__(self):
        return self.usuario.username
    
    class Meta:
        verbose_name = 'Rudiero'
        verbose_name_plural = 'Rudieros'
        ordering = ['usuario__username']

class Parceiro(models.Model):
    descricao_status_parceria = models.TextField(blank=True, null=True)
    status_parceria = models.CharField(max_length=20, choices=[('Em_Analise', 'Em Análise'), ('Aprovado', 'Aprovado'), ('Reprovado', 'Reprovado')], default='Em_Analise')
    cidade_estado = models.ForeignKey(Cidade_Estado, on_delete=models.CASCADE, related_name='parceiros')
    usuario = models.OneToOneField(Usuario, on_delete=models.CASCADE, related_name='parceiro')

    def __str__(self):
        return self.usuario.username
    
    class Meta:
        verbose_name = 'Parceiro'
        verbose_name_plural = 'Parceiros'
        ordering = ['usuario__username']

class Categoria(models.Model):
    nome = models.CharField(max_length=20, unique=True)

    def __str__(self):
        return self.nome
    
    class Meta:
        verbose_name = 'Categoria'
        verbose_name_plural = 'Categorias'
        ordering = ['nome']

class Tag(models.Model):
    nome = models.CharField(max_length=20)
    categoria = models.ForeignKey(Categoria, on_delete=models.CASCADE, related_name='tags')

    def __str__(self):
        return self.nome
    
    class Meta:
        unique_together = ('nome', 'categoria')
        verbose_name = 'Tag'
        verbose_name_plural = 'Tags'
        ordering = ['nome']

class Servico(models.Model):
    cnpj = models.CharField(max_length=15, unique=True)
    descricao_status_servico = models.TextField(blank=True, null=True)
    status_servico = models.CharField(max_length=20, choices=[('Em_Analise', 'Em Análise'), ('Aprovado', 'Aprovado'), ('Reprovado', 'Reprovado')], default='Em_Analise')
    nome = models.CharField(max_length=100)
    descricao = models.TextField()
    endereco = models.CharField(max_length=255)
    cep = models.CharField(max_length=8)
    capacidade = models.PositiveIntegerField(blank=True, null=True)
    codigo_servico = models.CharField(max_length=20, unique=True)
    preco_minimo = models.DecimalField(max_digits=10, decimal_places=2)
    preco_maximo = models.DecimalField(max_digits=10, decimal_places=2)
    parceiro = models.ForeignKey(Parceiro, on_delete=models.CASCADE, related_name='servicos')
    tags = models.ManyToManyField(Tag, related_name='servicos')

    def __str__(self):
        return self.nome
    
    class Meta:
        verbose_name = 'Serviço'
        verbose_name_plural = 'Serviços'
        ordering = ['nome']

class Horario(models.Model):
    dia_semana = models.CharField(max_length=20, choices=[('Segunda_Feira', 'Segunda-Feira'), ('Terca_Feira', 'Terça-Feira'), ('Quarta_Feira', 'Quarta-Feira'), ('Quinta_Feira', 'Quinta-Feira'), ('Sexta_Feira', 'Sexta-Feira'), ('Sabado', 'Sábado'), ('Domingo', 'Domingo')])
    hora_inicio = models.TimeField()
    hora_fim = models.TimeField()
    servico = models.ForeignKey(Servico, on_delete=models.CASCADE, related_name='horarios')

    def __str__(self):
        return f"{self.dia_semana} {self.hora_inicio} - {self.hora_fim} ({self.servico.nome})"
    
    class Meta:
        verbose_name = 'Horário'
        verbose_name_plural = 'Horários'
        ordering = ['dia_semana', 'hora_inicio']

class Imagem_Servico(models.Model):
    imagem = models.ImageField(upload_to='imagens_servico/')
    data_upload = models.DateTimeField(auto_now_add=True)
    servico = models.ForeignKey(Servico, on_delete=models.CASCADE, related_name='imagens')

    def __str__(self):
        return f"Imagem de {self.servico.nome}"
    
    class Meta:
        verbose_name = 'Imagem de Serviço'
        verbose_name_plural = 'Imagens de Serviço'
        ordering = ['servico__nome']
