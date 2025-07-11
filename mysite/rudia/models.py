from django.db import models
from django.core.exceptions import ValidationError
from django.contrib.auth.models import User

''' Importações das Classes de Validação de Modelo '''
from rudia.validacoes_modelos.operacoes_gerais import OperacoesValidacao 
from rudia.validacoes_modelos.validacoes_usuario import ValidacaoUsuario
from rudia.validacoes_modelos.validacoes_servico import ValidacaoServico, ValidacaoHorario, ValidacaoImagemServico
from rudia.validacoes_modelos.validacoes_cidade import ValidacaoCidade
from rudia.validacoes_modelos.validacoes_categoria_tag import ValidacaoCategoria, ValidacaoTag
from rudia.validacoes_modelos.validacoes_endereco import ValidacaoEndereco
from rudia.validacoes_modelos.validacoes_localidade import ValidacaoLocalidade, ValidacaoImagemLocalidade

# Modelos da Aplicação Rudiá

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
    def telefone_formatado(self) -> str:
        if self.telefone:
            return f"({self.telefone[:2]}) {self.telefone[2:7]}-{self.telefone[7:]}"
        return None

    def clean(self):
        errors = {}

        ValidacaoUsuario.validar_username(self.username, errors, self.id)
        ValidacaoUsuario.validar_nome(self.nome, errors)
        ValidacaoUsuario.validar_email(self.email, errors, self.id)
        ValidacaoUsuario.validar_senha(self.password, errors)
        ValidacaoUsuario.validar_telefone(self.telefone, errors, self.id)
        ValidacaoUsuario.validar_foto_perfil(self.foto_perfil, errors)

        if errors:
            raise ValidationError(errors)
    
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
    sexo = models.CharField(max_length=10, choices=[('M', 'Masculino'), ('F', 'Feminino')], blank=True, null=True)
    data_nascimento = models.DateField(blank=True, null=True)
    foto_perfil = models.ImageField(upload_to='fotos_perfil/', blank=True, null=True)

    ''' Algumas Propriedades para Auxiliar no Manuseio do Administrador '''
    @property
    def telefone_formatado(self) -> str:
        if self.telefone:
            return f"({self.telefone[:2]}) {self.telefone[2:7]}-{self.telefone[7:]}"
        return None

    @property
    def idade(self) -> int:
        if self.data_nascimento:
            today = date.today()
            return today.year - self.data_nascimento.year - ((today.month, today.day) < (self.data_nascimento.month, self.data_nascimento.day))
        return None

    def clean(self):
        errors = {}

        ValidacaoUsuario.validar_username(self.username, errors, self.id)
        ValidacaoUsuario.validar_nome(self.nome, errors)
        ValidacaoUsuario.validar_email(self.email, errors, self.id)
        ValidacaoUsuario.validar_senha(self.password, errors)
        ValidacaoUsuario.validar_telefone(self.telefone, errors, self.id)
        ValidacaoUsuario.validar_sexo(self.sexo, errors)
        ValidacaoUsuario.validar_data_nascimento(self.data_nascimento, errors)
        ValidacaoUsuario.validar_foto_perfil(self.foto_perfil, errors)

        if errors:
            raise ValidationError(errors)
    
    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.username

    class Meta:
        verbose_name = 'Administrador'
        verbose_name_plural = 'Administradores'
        ordering = ['username']

class Cidade(models.Model):
    nome_cidade = models.CharField(max_length=50)
    estado = models.CharField(max_length=2)

    ''' Algumas Propriedades para Auxiliar no Manuseio da Cidade/Estado '''
    @property
    def cidade_estado_formatado(self) -> str:
        return f"{self.cidade}/{self.estado}"

    def clean(self):
        errors = {}
        
        ValidacaoCidade.validar_nome_cidade(self.nome_cidade, self.estado, errors, self.id)

        if errors:
            raise ValidationError(errors)
    
    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.cidade} - {self.estado}"
    
    class Meta:
        constraints = [models.UniqueConstraint(fields=['nome_cidade', 'estado'], name='unique_cidade_estado')]
        verbose_name = 'Cidade'
        verbose_name_plural = 'Cidades'
        ordering = ['nome_cidade', 'estado']

class Rudiero(models.Model):
    data_nascimento = models.DateField(blank=True, null=True)
    sexo = models.CharField(max_length=10, choices=[('M', 'Masculino'), ('F', 'Feminino')], blank=True, null=True)
    usuario = models.OneToOneField(Usuario, on_delete=models.CASCADE, related_name='rudiero')

    ''' Algumas Propriedades para Auxiliar no Manuseio do Rudiero '''
    @property
    def idade(self) -> int:
        if self.data_nascimento:
            today = date.today()
            return today.year - self.data_nascimento.year - ((today.month, today.day) < (self.data_nascimento.month, self.data_nascimento.day))
        return None

    def clean(self):
        errors = {}
        
        ValidacaoUsuario.validar_data_nascimento(self.data_nascimento, errors)
        ValidacaoUsuario.validar_sexo(self.sexo, errors)
        ValidacaoUsuario.validar_usuario(self.usuario, errors)
        
        if errors:
            raise ValidationError(errors)
    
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
    status_parceria = models.CharField(max_length=20, choices=[('Em_Analise', 'Em Análise'), ('Aprovado', 'Aprovado'), ('Reprovado', 'Reprovado')], default='Em_Analise')
    observacao_status_parceria = models.TextField(blank=True, null=True)
    cidade = models.ForeignKey(Cidade, on_delete=models.CASCADE, related_name='parceiros')
    usuario = models.OneToOneField(Usuario, on_delete=models.CASCADE, related_name='parceiro')

    def clean(self):
        errors = {}

        ValidacaoUsuario.validar_observacao_status_parceria(self.observacao_status_parceria, self.status_parceria, errors)
        ValidacaoUsuario.validar_cidade(self.cidade, errors)
        ValidacaoUsuario.validar_usuario(self.usuario, errors)

        if errors:
            raise ValidationError(errors)
    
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
        
        ValidacaoCategoria.validar_nome_categoria(self.nome_categoria, errors, self.id)

        if errors:
            raise ValidationError(errors)
    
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
        
        ValidacaoTag.validar_nome_tag(self.nome_tag, self.categoria, errors, self.id)

        if errors:
            raise ValidationError(errors)
    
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

        ValidacaoEndereco.validar_cep(self.cep, errors)
        ValidacaoEndereco.validar_logradouro(self.logradouro, errors)
        ValidacaoEndereco.validar_numero(self.numero, errors)
        ValidacaoEndereco.validar_complemento(self.complemento, errors)

        if errors:
            raise ValidationError(errors)
    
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
    codigo_servico = models.CharField(max_length=10, unique=True)
    capacidade = models.PositiveIntegerField(blank=True, null=True)
    preco_minimo = models.DecimalField(max_digits=10, decimal_places=2)
    preco_maximo = models.DecimalField(max_digits=10, decimal_places=2)
    status_servico = models.CharField(max_length=20, choices=[('Em_Analise', 'Em Análise'), ('Aprovado', 'Aprovado'), ('Reprovado', 'Reprovado')], default='Em_Analise')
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
    def preco_medio_formatado(self) -> str:
        preco_medio = (self.preco_minimo + self.preco_maximo) / 2
        return f"R$ {preco_medio:.2f}"

    def clean(self):
        errors = {}
        
        ValidacaoServico.validar_cnpj(self.cnpj, errors, self.id)
        ValidacaoServico.validar_nome_servico(self.nome_servico, errors)
        ValidacaoServico.validar_descricao_servico(self.descricao_servico, errors)
        ValidacaoServico.validar_codigo_servico(self.codigo_servico, errors, self.id)
        ValidacaoServico.validar_capacidade_servico(self.capacidade, errors)
        ValidacaoServico.validar_preco_servico(self.preco_minimo, self.preco_maximo, errors)
        ValidacaoServico.validar_observacao_status_servico(self.observacao_status_servico, self.status_servico, errors)
        ValidacaoServico.validar_endereco(self.endereco, errors)
        ValidacaoServico.validar_cidade(self.cidade, errors)
        ValidacaoServico.validar_parceiro(self.parceiro, errors)
        ValidacaoServico.validar_categoria(self.categoria, self.tags, errors)

        if errors:
            raise ValidationError(errors)
    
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
    dia_semana = models.CharField(max_length=20, choices=[('Segunda_Feira', 'Segunda-Feira'), ('Terca_Feira', 'Terça-Feira'), ('Quarta_Feira', 'Quarta-Feira'), ('Quinta_Feira', 'Quinta-Feira'), ('Sexta_Feira', 'Sexta-Feira'), ('Sabado', 'Sábado'), ('Domingo', 'Domingo')])
    hora_inicio = models.TimeField()
    hora_fim = models.TimeField()
    servico = models.ForeignKey(Servico, on_delete=models.CASCADE, related_name='horarios')

    ''' Algumas Propriedades para Auxiliar no Manuseio do Horário '''
    @property
    def horario_formatado(self) -> str:
        return f"{self.hora_inicio.strftime('%H:%M')} - {self.hora_fim.strftime('%H:%M')}"

    def clean(self):
        error = {}
        
        ValidacaoHorario.validar_dia_semana(self.dia_semana, error)
        ValidacaoHorario.validar_hora_inicio_fim(self.hora_inicio, self.hora_fim, error)
        ValidacaoServico.validar_servico(self.servico, error)

        if error:
            raise ValidationError(error)
    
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
    def imagem_servico_url(self) -> str:
        if self.imagem_servico:
            return self.imagem_servico.url
        return None
    
    @property
    def data_upload_formatada(self) -> str:
        if self.data_upload:
            return self.data_upload.strftime('%d/%m/%Y - %H:%M:%S')
        return None

    def clean(self):
        error = {}
        
        ValidacaoImagemServico.validar_imagem_servico(self.imagem_servico, error)
        ValidacaoServico.validar_servico(self.servico, error)

        if error:
            raise ValidationError(error)
    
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
        error = {}
        
        ValidacaoLocalidade.validar_nome_localidade(self.nome_localidade, error)
        ValidacaoLocalidade.validar_descricao_localidade(self.descricao_localidade, error)
        ValidacaoLocalidade.validar_cidade(self.cidade, error)

        if error:
            raise ValidationError(error)
    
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
    def imagem_localidade_url(self) -> str:
        if self.imagem_localidade:
            return self.imagem_localidade.url
        return None
    
    @property
    def data_upload_formatada(self) -> str:
        if self.data_upload:
            return self.data_upload.strftime('%d/%m/%Y - %H:%M:%S')
        return None

    def clean(self):
        error = {}
        
        ValidacaoImagemLocalidade.validar_imagem_localidade(self.imagem_localidade, error)
        ValidacaoImagemLocalidade.validar_localidade(self.localidade, error)

        if error:
            raise ValidationError(error)
    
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
    quantidade_pessoas = models.PositiveIntegerField(blank=True, null=True)
    quantidade_dias = models.PositiveIntegerField()
    data_criacao = models.DateTimeField(auto_now_add=True)
    rudiero = models.ForeignKey(Rudiero, on_delete=models.CASCADE, related_name='roteiros')
    localidade = models.ForeignKey(Localidade, on_delete=models.CASCADE, related_name='roteiros')
    servicos = models.ManyToManyField(Servico, related_name='roteiros')

    ''' Algumas Propriedades para Auxiliar no Manuseio do Roteiro '''
    @property
    def orcamento_formatado(self) -> str:
        return f"R$ {self.orcamento:.2f}"
    
    @property
    def data_criacao_formatada(self) -> str:
        if self.data_criacao:
            return self.data_criacao.strftime('%d/%m/%Y - %H:%M:%S')
        return None

    def clean(self):
        error = {}
        
        ValidacaoRoteiro.validar_nome_roteiro(self.nome_roteiro, error)
        ValidacaoRoteiro.validar_descricao_roteiro(self.descricao_roteiro, error)
        ValidacaoRoteiro.validar_orcamento_roteiro(self.orcamento, error)
        ValidacaoRoteiro.validar_quantidade_pessoas(self.quantidade_pessoas, error)
        ValidacaoRoteiro.validar_quantidade_dias(self.quantidade_dias, error)
        ValidacaoRoteiro.validar_rudiero(self.rudiero, error)
        ValidacaoRoteiro.validar_localidade(self.localidade, error)

        if error:
            raise ValidationError(error)
    
    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nome_roteiro
    
    class Meta:
        verbose_name = 'Roteiro'
        verbose_name_plural = 'Roteiros'
        ordering = ['rudiero__usuario__username']



''' Classes de Validação dos Modelos '''
from datetime import date
from decimal import Decimal

class ValidacaoRoteiro:
    @staticmethod
    def validar_nome_roteiro(nome_roteiro:str, errors:dict) -> None:
        '''
        Validações de Nome do Roteiro
        1. Nome do roteiro é obrigatório
        2. Nome do roteiro deve conter apenas letras e espaços
        3. Nome do roteiro deve ter pelo menos 10 caracteres
        4. Nome do roteiro deve ter no máximo 100 caracteres
        '''
        if not nome_roteiro:
            OperacoesValidacao.adicionar_mensagens_erros('nome_roteiro', "O campo 'nome' é obrigatório.", errors)
        else:
            if not OperacoesValidacao.contem_apenas_letras_e_espacos(nome_roteiro):
                OperacoesValidacao.adicionar_mensagens_erros('nome_roteiro', "O campo 'nome' deve conter apenas letras e espaços.", errors)
            if len(nome_roteiro) < 10:
                OperacoesValidacao.adicionar_mensagens_erros('nome_roteiro', "O campo 'nome' deve ter pelo menos 10 caracteres.", errors)
            if len(nome_roteiro) > 100:
                OperacoesValidacao.adicionar_mensagens_erros('nome_roteiro', "O campo 'nome' deve ter no máximo 100 caracteres.", errors)

    @staticmethod
    def validar_descricao_roteiro(descricao_roteiro:str, errors:dict) -> None:
        '''
        Validações de Descrição do Roteiro
        1. Descrição do roteiro é obrigatória
        2. Descrição do roteiro deve ter pelo menos 20 caracteres
        3. Descrição do roteiro deve ter no máximo 500 caracteres
        '''
        if not descricao_roteiro:
            OperacoesValidacao.adicionar_mensagens_erros('descricao_roteiro', "O campo 'descrição' é obrigatório.", errors)
        else:
            if len(descricao_roteiro) < 20:
                OperacoesValidacao.adicionar_mensagens_erros('descricao_roteiro', "A descrição deve ter pelo menos 20 caracteres.", errors)
            if len(descricao_roteiro) > 500:
                OperacoesValidacao.adicionar_mensagens_erros('descricao_roteiro', "A descrição não pode ter mais de 500 caracteres.", errors)
    
    @staticmethod
    def validar_orcamento_roteiro(orcamento_roteiro:Decimal, errors:dict) -> None:
        '''
        Validações de Orçamento do Roteiro
        1. Orçamento do roteiro é obrigatório
        2. Orçamento do roteiro deve ser um número positivo maior que zero
        '''
        if orcamento_roteiro is None:
            OperacoesValidacao.adicionar_mensagens_erros('orcamento', "O campo 'orçamento' é obrigatório.", errors)
        elif orcamento_roteiro <= 0:
            OperacoesValidacao.adicionar_mensagens_erros('orcamento', "O orçamento deve ser um valor maior que zero.", errors)
    
    def validar_quantidade_pessoas(quantidade_pessoas:int, errors:dict) -> None:
        '''
        Validações de Quantidade de Pessoas do Roteiro
        1. Quantidade de pessoas é obrigatória
        2. Quantidade de pessoas deve ser um número inteiro positivo
        '''
        if quantidade_pessoas is None:
            OperacoesValidacao.adicionar_mensagens_erros('quantidade_pessoas', "O campo 'quantidade de pessoas' é obrigatório.", errors)
        elif not isinstance(quantidade_pessoas, int) or quantidade_pessoas <= 0:
            OperacoesValidacao.adicionar_mensagens_erros('quantidade_pessoas', "A quantidade de pessoas deve ser um número inteiro positivo.", errors)
    
    @staticmethod
    def validar_quantidade_dias(quantidade_dias:int, errors:dict) -> None:
        '''
        Validações de Quantidade de Dias do Roteiro
        1. Quantidade de dias é obrigatória
        2. Quantidade de dias deve ser um número inteiro positivo
        '''
        if quantidade_dias is None:
            OperacoesValidacao.adicionar_mensagens_erros('quantidade_dias', "O campo 'quantidade de dias' é obrigatório.", errors)
        elif not isinstance(quantidade_dias, int) or quantidade_dias <= 0:
            OperacoesValidacao.adicionar_mensagens_erros('quantidade_dias', "A quantidade de dias deve ser um número inteiro positivo.", errors)
    
    @staticmethod
    def validar_rudiero(rudiero:Rudiero, errors:dict) -> None:
        '''
        Validações da Chave Estrangeira Rudiero
        1. Rudiero é obrigatório
        2. Rudiero deve existir
        '''
        OperacoesValidacao.validar_foreign_key("rudiero", rudiero, "rudiero", Rudiero, errors)
    
    @staticmethod
    def validar_localidade(localidade:Localidade, errors:dict) -> None:
        '''
        Validações da Chave Estrangeira Localidade
        1. Localidade é obrigatória
        2. Localidade deve existir
        '''
        OperacoesValidacao.validar_foreign_key("localidade", localidade, "localidade", Localidade, errors)
