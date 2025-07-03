from django.db import models
from django.core.exceptions import ValidationError
from django.contrib.auth.models import User

# Modelos da Aplicação Rudiá
class Usuario(User):
    nome = models.CharField(max_length=100, blank=True, null=True)
    telefone = models.CharField(max_length=11, blank=True, null=True)
    foto_perfil = models.ImageField(upload_to='fotos_perfil/', blank=True, null=True)

    def clean(self):
        error = {}
        if not self.username:
            error['username'] = "O campo 'username' é obrigatório."
        if not self.email:
            error['email'] = "O campo 'email' é obrigatório."
        if not self.password:
            error['password'] = "O campo 'senha' é obrigatório."
        if error:
            raise ValidationError(error)
    
    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.username

    class Meta:
        verbose_name = 'Usuário'
        verbose_name_plural = 'Usuários'
        ordering = ['username']
    
class Administrador(User):
    nome = models.CharField(max_length=100, blank=True, null=True)
    telefone = models.CharField(max_length=11, blank=True, null=True)
    sexo = models.CharField(max_length=10, choices=[('M', 'Masculino'), ('F', 'Feminino')], blank=True, null=True)
    data_nascimento = models.DateField(blank=True, null=True)
    foto_perfil = models.ImageField(upload_to='fotos_perfil/', blank=True, null=True)

    def clean(self):
        error = {}
        if not self.username:
            error['username'] = "O campo 'username' é obrigatório."
        if not self.email:
            error['email'] = "O campo 'email' é obrigatório."
        if not self.password:
            error['password'] = "O campo 'senha' é obrigatório."
        if error:
            raise ValidationError(error)
    
    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.username

    class Meta:
        verbose_name = 'Administrador'
        verbose_name_plural = 'Administradores'
        ordering = ['username']


class CidadeEstado(models.Model):
    cidade = models.CharField(max_length=50)
    estado = models.CharField(max_length=2)

    def clean(self):
        error = {}
        if not self.cidade:
            error['cidade'] = "O campo 'cidade' é obrigatório."
        if not self.estado:
            error['estado'] = "O campo 'estado' é obrigatório."
        if error:
            raise ValidationError(error)
    
    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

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

    def clean(self):
        error = {}
        if not self.usuario:
            error['usuario'] = "O campo 'usuário' é obrigatório."
        if error:
            raise ValidationError(error)
    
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
    observacao_status_parceria = models.TextField(blank=True, null=True)
    status_parceria = models.CharField(max_length=20, choices=[('Em_Analise', 'Em Análise'), ('Aprovado', 'Aprovado'), ('Reprovado', 'Reprovado')], default='Em_Analise')
    cidade_estado = models.ForeignKey(CidadeEstado, on_delete=models.CASCADE, related_name='parceiros')
    usuario = models.OneToOneField(Usuario, on_delete=models.CASCADE, related_name='parceiro')

    def clean(self):
        error = {}
        if not self.usuario:
            error['usuario'] = "O campo 'usuário' é obrigatório."
        if error:
            raise ValidationError(error)
    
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
    nome = models.CharField(max_length=20, unique=True)

    def clean(self):
        error = {}
        if not self.nome:
            error['nome'] = "O campo 'nome' é obrigatório."
        if error:
            raise ValidationError(error)
    
    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nome
    
    class Meta:
        verbose_name = 'Categoria'
        verbose_name_plural = 'Categorias'
        ordering = ['nome']

class Tag(models.Model):
    nome = models.CharField(max_length=20)
    categoria = models.ForeignKey(Categoria, on_delete=models.CASCADE, related_name='tags')

    def clean(self):
        error = {}
        if not self.nome:
            error['nome'] = "O campo 'nome' é obrigatório."
        if not self.categoria:
            error['categoria'] = "O campo 'categoria' é obrigatório."
        if error:
            raise ValidationError(error)
    
    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nome
    
    class Meta:
        unique_together = ('nome', 'categoria')
        verbose_name = 'Tag'
        verbose_name_plural = 'Tags'
        ordering = ['nome']

class Servico(models.Model):
    cnpj = models.CharField(max_length=15, unique=True)
    observacao_status_servico = models.TextField(blank=True, null=True)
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

    def clean(self):
        error = {}
        if not self.cnpj:
            error['cnpj'] = "O campo 'CNPJ' é obrigatório."
        if not self.nome:
            error['nome'] = "O campo 'nome' é obrigatório."
        if not self.descricao:
            error['descricao'] = "O campo 'descrição' é obrigatório."
        if not self.endereco:
            error['endereco'] = "O campo 'endereço' é obrigatório."
        if not self.cep:
            error['cep'] = "O campo 'CEP' é obrigatório."
        if not self.codigo_servico:
            error['codigo_servico'] = "O campo 'código do serviço' é obrigatório."
        if not self.preco_minimo or self.preco_minimo < 0:
            error['preco_minimo'] = "O campo 'preço mínimo' deve ser um valor positivo."
        if not self.preco_maximo or self.preco_maximo < 0:
            error['preco_maximo'] = "O campo 'preço máximo' deve ser um valor positivo."
        if error:
            raise ValidationError(error)
    
    def save(self, *args, **kwargs):    
        self.full_clean()
        super().save(*args, **kwargs)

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

    def clean(self):
        error = {}
        if not self.dia_semana:
            error['dia_semana'] = "O campo 'dia da semana' é obrigatório."
        if not self.hora_inicio:
            error['hora_inicio'] = "O campo 'hora de início' é obrigatório."
        if not self.hora_fim:
            error['hora_fim'] = "O campo 'hora de fim' é obrigatório."
        if self.hora_inicio >= self.hora_fim:
            error['hora_fim'] = "A 'hora de fim' deve ser posterior à 'hora de início'."
        if not self.servico:
            error['servico'] = "O campo 'serviço' é obrigatório."
        if error:
            raise ValidationError(error)
    
    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.dia_semana} {self.hora_inicio} - {self.hora_fim} ({self.servico.nome})"
    
    class Meta:
        verbose_name = 'Horário'
        verbose_name_plural = 'Horários'
        ordering = ['dia_semana', 'hora_inicio']

class ImagemServico(models.Model):
    imagem = models.ImageField(upload_to='imagens_servico/')
    data_upload = models.DateTimeField(auto_now_add=True)
    servico = models.ForeignKey(Servico, on_delete=models.CASCADE, related_name='imagens')

    def clean(self):
        error = {}
        if not self.imagem:
            error['imagem'] = "O campo 'imagem' é obrigatório."
        if not self.servico:
            error['servico'] = "O campo 'serviço' é obrigatório."
        if error:
            raise ValidationError(error)
    
    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Imagem de {self.servico.nome}"
    
    class Meta:
        verbose_name = 'Imagem de Serviço'
        verbose_name_plural = 'Imagens de Serviço'
        ordering = ['servico__nome']

class Localidade(models.Model):
    nome = models.CharField(max_length=100, unique=True)
    descricao = models.TextField()
    cidade_estado = models.ForeignKey(CidadeEstado, on_delete=models.CASCADE, related_name='localidades')

    def clean(self):
        error = {}
        if not self.nome:
            error['nome'] = "O campo 'nome' é obrigatório."
        if not self.descricao:
            error['descricao'] = "O campo 'descrição' é obrigatório."
        if not self.cidade_estado:
            error['cidade_estado'] = "O campo 'cidade/estado' é obrigatório."
        if error:
            raise ValidationError(error)
    
    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nome
    
    class Meta:
        verbose_name = 'Localidade'
        verbose_name_plural = 'Localidades'
        ordering = ['nome']

class ImagemLocalidade(models.Model):
    imagem = models.ImageField(upload_to='imagens_localidade/')
    data_upload = models.DateTimeField(auto_now_add=True)
    localidade = models.ForeignKey(Localidade, on_delete=models.CASCADE, related_name='imagens')

    def clean(self):
        error = {}
        if not self.imagem:
            error['imagem'] = "O campo 'imagem' é obrigatório."
        if not self.localidade:
            error['localidade'] = "O campo 'localidade' é obrigatório."
        if error:
            raise ValidationError(error)
    
    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Imagem de {self.localidade.nome}"
    
    class Meta:
        verbose_name = 'Imagem de Localidade'
        verbose_name_plural = 'Imagens de Localidade'
        ordering = ['localidade__nome']

class Roteiro(models.Model):
    nome = models.CharField(max_length=100)
    descricao = models.TextField()
    orcamento = models.DecimalField(max_digits=10, decimal_places=2)
    capacidade = models.PositiveIntegerField(blank=True, null=True)
    quantidade_dias = models.PositiveIntegerField()
    data_criacao = models.DateTimeField(auto_now_add=True)
    rudiero = models.ForeignKey(Rudiero, on_delete=models.CASCADE, related_name='roteiros')
    localidade = models.ForeignKey(Localidade, on_delete=models.CASCADE, related_name='roteiros')
    servicos = models.ManyToManyField(Servico, related_name='roteiros')

    def clean(self):
        error = {}
        if not self.nome:
            error['nome'] = "O campo 'nome' é obrigatório."
        if not self.descricao:
            error['descricao'] = "O campo 'descrição' é obrigatório."
        if not self.orcamento or self.orcamento < 0:
            error['orcamento'] = "O campo 'orçamento' deve ser um valor positivo."
        if not self.quantidade_dias or self.quantidade_dias <= 0:
            error['quantidade_dias'] = "O campo 'quantidade de dias' deve ser um valor positivo."
        if not self.rudiero:
            error['rudiero'] = "O campo 'rudiero' é obrigatório."
        if not self.localidade:
            error['localidade'] = "O campo 'localidade' é obrigatório."
        if error:
            raise ValidationError(error)
    
    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nome
    
    class Meta:
        verbose_name = 'Roteiro'
        verbose_name_plural = 'Roteiros'
        ordering = ['rudiero__usuario__username']
