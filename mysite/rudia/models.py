from django.db import models
from django.core.exceptions import ValidationError
from django.contrib.auth.models import User

# Modelos da Aplicação Rudiá

'''
Observações Temporárias:
1. As relações ManyToMany não foram validadas ainda (Perguntar a Andre como fazer as validações)!
  - Caso 1: Um Serviço deve ter 1 Tag ou mais de apenas uma Categoria.
  - Caso 2: Um Roteiro deve ter 1 Serviço ou mais.
'''

class Usuario(User):
    nome = models.CharField(max_length=100, blank=True, null=True)
    telefone = models.CharField(max_length=11, blank=True, null=True)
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

        ValidacaoUsuario.validar_username(self.username, errors)
        ValidacaoUsuario.validar_email(self.email, errors)
        ValidacaoUsuario.validar_senha(self.password, errors)
        ValidacaoUsuario.validar_nome(self.nome, errors)
        ValidacaoUsuario.validar_telefone(self.telefone, errors)
        ValidacaoUsuario.validar_foto_perfil(self.foto_perfil, errors)

        if errors:
            raise ValidationError(errors)
    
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

        ValidacaoUsuario.validar_username(self.username, errors)
        ValidacaoUsuario.validar_email(self.email, errors)
        ValidacaoUsuario.validar_senha(self.password, errors)
        ValidacaoUsuario.validar_nome(self.nome, errors)
        ValidacaoUsuario.validar_telefone(self.telefone, errors)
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


class CidadeEstado(models.Model):
    cidade = models.CharField(max_length=50)
    estado = models.CharField(max_length=2)

    ''' Algumas Propriedades para Auxiliar no Manuseio da Cidade/Estado '''
    @property
    def cidade_estado_formatado(self) -> str:
        return f"{self.cidade}/{self.estado}"

    def clean(self):
        errors = {}
        
        ValidacaoCidadeEstado.validar_cidade(self.cidade, errors)
        ValidacaoCidadeEstado.validar_estado(self.estado, errors)

        if errors:
            raise ValidationError(errors)
    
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
    observacao_status_parceria = models.TextField(blank=True, null=True)
    status_parceria = models.CharField(max_length=20, choices=[('Em_Analise', 'Em Análise'), ('Aprovado', 'Aprovado'), ('Reprovado', 'Reprovado')], default='Em_Analise')
    cidade_estado = models.ForeignKey(CidadeEstado, on_delete=models.CASCADE, related_name='parceiros')
    usuario = models.OneToOneField(Usuario, on_delete=models.CASCADE, related_name='parceiro')

    def clean(self):
        errors = {}

        ValidacaoUsuario.validar_observacao_status_parceria(self.observacao_status_parceria, self.status_parceria, errors)
        ValidacaoUsuario.validar_cidade_estado(self.cidade_estado, errors)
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
        
        ValidacaoCategoria.validar_nome_categoria(self.nome_categoria, errors)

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
        
        ValidacaoTag.validar_nome_tag(self.nome_tag, self.categoria, errors)

        if errors:
            raise ValidationError(errors)
    
    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nome_tag
    
    class Meta:
        unique_together = ('nome_tag', 'categoria')
        verbose_name = 'Tag'
        verbose_name_plural = 'Tags'
        ordering = ['nome_tag']

class Servico(models.Model):
    cnpj = models.CharField(max_length=15, unique=True)
    observacao_status_servico = models.TextField(blank=True, null=True)
    status_servico = models.CharField(max_length=20, choices=[('Em_Analise', 'Em Análise'), ('Aprovado', 'Aprovado'), ('Reprovado', 'Reprovado')], default='Em_Analise')
    nome_servico = models.CharField(max_length=100)
    descricao_servico = models.TextField()
    endereco = models.CharField(max_length=255)
    cep = models.CharField(max_length=8)
    capacidade = models.PositiveIntegerField(blank=True, null=True)
    codigo_servico = models.CharField(max_length=10, unique=True)
    preco_minimo = models.DecimalField(max_digits=10, decimal_places=2)
    preco_maximo = models.DecimalField(max_digits=10, decimal_places=2)
    parceiro = models.ForeignKey(Parceiro, on_delete=models.CASCADE, related_name='servicos')
    tags = models.ManyToManyField(Tag, related_name='servicos')
    
    ''' Algumas Propriedades para Auxiliar no Manuseio do Serviço '''
    @property
    def cnpj_formatado(self) -> str:
        return f"{self.cnpj[:2]}.{self.cnpj[2:5]}.{self.cnpj[5:8]}/{self.cnpj[8:12]}-{self.cnpj[12:]}"

    @property
    def cep_formatado(self) -> str:
        return f"{self.cep[:5]}-{self.cep[5:]}" 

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
        error = {}
        
        ValidacaoServico.validar_cnpj(self.cnpj, error)
        ValidacaoServico.validar_observacao_status_servico(self.observacao_status_servico, self.status_servico, error)
        ValidacaoServico.validar_nome_servico(self.nome_servico, error)
        ValidacaoServico.validar_descricao_servico(self.descricao_servico, error)
        ValidacaoServico.validar_endereco_servico(self.endereco, error)
        ValidacaoServico.validar_cep_servico(self.cep, error)
        ValidacaoServico.validar_capacidade_servico(self.capacidade, error)
        ValidacaoServico.validar_codigo_servico(self.codigo_servico, error)
        ValidacaoServico.validar_preco_servico(self.preco_minimo, self.preco_maximo, error)
        ValidacaoServico.validar_parceiro(self.parceiro, error)

        if error:
            raise ValidationError(error)
    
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
        ValidacaoHorario.validar_servico(self.servico, error)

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
        ValidacaoImagemServico.validar_servico(self.servico, error)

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
    cidade_estado = models.ForeignKey(CidadeEstado, on_delete=models.CASCADE, related_name='localidades')

    def clean(self):
        error = {}
        
        ValidacaoLocalidade.validar_nome_localidade(self.nome_localidade, error)
        ValidacaoLocalidade.validar_descricao_localidade(self.descricao_localidade, error)
        ValidacaoLocalidade.validar_cidade_estado(self.cidade_estado, error)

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
from dateutil.relativedelta import relativedelta
from datetime import date, time
from decimal import Decimal
import re

class OperacoesValidacao:
    @staticmethod
    def adicionar_mensagens_erros(key:str, message:str, errors:dict) -> None:
        if key not in errors:
            errors[key] = []
        errors[key].append(message)
    
    @staticmethod
    def contem_apenas_letras_e_espacos(texto:str) -> bool:
        return all(char.isalpha() or char.isspace() for char in texto)
    
    @staticmethod
    def validar_foreign_key(key:str, campo_valor, campo_nome: str, modelo: type[models.Model], errors: dict) -> bool:
        erro_nao_encontrado = True
        if not campo_valor:
            erro_nao_encontrado = False
            OperacoesValidacao.adicionar_mensagens_erros(key, f"O campo '{campo_nome}' é obrigatório.", errors)
        elif not hasattr(campo_valor, 'id') or not modelo.objects.filter(pk=campo_valor.id).exists():
            erro_nao_encontrado = False
            OperacoesValidacao.adicionar_mensagens_erros(key, f"O {campo_nome} especificado não existe.", errors)
        
        return erro_nao_encontrado

class ValidacaoUsuario:
    @staticmethod
    def validar_username(username:str, errors:dict) -> None:
        '''
        Validações de Username
        1. Username é obrigatório
        2. Username deve ser único
        3. Username não pode ser um nome reservado
        4. Username deve ter pelo menos 5 caracteres
        5. Username deve ter no máximo 150 caracteres
        6. Username não pode conter letras com acento
        7. Username não pode conter caracteres especiais, exceto (como !, @, #, $, %, &, *, etc.)
        8. Username não pode conter pontos ou espaços
        9. Username não pode conter símbolos repetidos consecutivos, como '__'
        10. Username não pode conter apenas números
        11. Username deve conter pelo menos uma letra ou número
        '''
        RESERVADOS = ['admin', 'root', 'support', 'login', 'cadastrar', 'user', 'null']

        if not username:
            OperacoesValidacao.adicionar_mensagens_erros('username', "O campo 'username' é obrigatório.", errors)
        elif Usuario.objects.filter(username=username).exists():
            OperacoesValidacao.adicionar_mensagens_erros('username', "Já existi um usuário com esse 'username'", errors)
        elif username in RESERVADOS:
            OperacoesValidacao.adicionar_mensagens_erros('username', "Este 'username' não está disponível.", errors)
        else:
            if len(username) < 5:
                OperacoesValidacao.adicionar_mensagens_erros('username', "O campo 'username' deve ter pelo menos 5 caracteres.", errors)
            if len(username) > 150:
                OperacoesValidacao.adicionar_mensagens_erros('username', "O campo 'username' deve ter no máximo 150 caracteres.", errors)
            if re.search(r'[^\x00-\x7F]', username):
                OperacoesValidacao.adicionar_mensagens_erros('username', "O campo 'username' não pode conter acentos ou caracteres especiais diferentes de (!, @, #, $, %, &, *, etc.).", errors)
            if re.search(r'[.\s]', username):
                OperacoesValidacao.adicionar_mensagens_erros('username', "O campo 'username' não pode conter pontos ou espaços.", errors)
            if re.search(r'([^\w\s])\1', username):
                OperacoesValidacao.adicionar_mensagens_erros('username', "O campo 'username' não pode conter símbolos repetidos consecutivos, como '__'.", errors)
            if username.isdigit():     
                OperacoesValidacao.adicionar_mensagens_erros('username', "O campo 'username' não pode conter apenas números.", errors)
            if not re.search(r'[a-zA-Z0-9]', username):
                OperacoesValidacao.adicionar_mensagens_erros('username', "O campo 'username' deve conter pelo menos uma letra ou número.", errors)

    @staticmethod
    def validar_email(email:str, errors:dict) -> None:
        '''
        Validações de Email
        1. Email é obrigatório
        2. Email deve ser único
        3. Email deve ser um endereço de email válido
        '''
        if not email:
            OperacoesValidacao.adicionar_mensagens_erros('email', "O campo 'email' é obrigatório.", errors)
        elif Usuario.objects.filter(email=email).exists():
            OperacoesValidacao.adicionar_mensagens_erros('email', "Já existe um usuário com esse 'email'.", errors)
        elif not re.match(r'^[\w\.-]+@[\w\.-]+\.\w+$', email):
            OperacoesValidacao.adicionar_mensagens_erros('email', "O campo 'email' deve ser um endereço de email válido.", errors)
    
    @staticmethod
    def validar_senha(senha:str, errors:dict) -> None:
        '''
        Validações de Senha
        1. Senha é obrigatória
        2. Senha deve ter pelo menos 8 caracteres
        3. Senha deve ter no maximo 128 caracteres
        4. Senha deve conter pelo menos uma letra maiúscula
        5. Senha deve conter pelo menos uma letra minúscula
        6. Senha deve conter pelo menos um número
        7. Senha deve conter pelo menos um caractere especial (como !, @, #, $, %, &, *, etc.)
        8. Senha não pode conter espaços em branco
        '''
        if not senha:
            OperacoesValidacao.adicionar_mensagens_erros('senha', "O campo 'senha' é obrigatório.", errors)
        else:
            if len(senha) < 8:
                OperacoesValidacao.adicionar_mensagens_erros('senha', "O campo 'senha' deve ter pelo menos 8 caracteres.", errors)
            if len(senha) > 128:
                OperacoesValidacao.adicionar_mensagens_erros('senha', "O campo 'senha' deve ter no máximo 128 caracteres.", errors)
            if not re.search(r'[A-Z]', senha):
                OperacoesValidacao.adicionar_mensagens_erros('senha', "A senha deve conter pelo menos uma letra maiúscula.", errors)
            if not re.search(r'[a-z]', senha):
                OperacoesValidacao.adicionar_mensagens_erros('senha', "A senha deve conter pelo menos uma letra minúscula.", errors)
            if not re.search(r'\d', senha):
                OperacoesValidacao.adicionar_mensagens_erros('senha', "A senha deve conter pelo menos um número.", errors)
            if not re.search(r'[!@#$%^&*(),.?":{}|<>]', senha):
                OperacoesValidacao.adicionar_mensagens_erros('senha', "A senha deve conter pelo menos um caractere especial.", errors)
            if re.search(r'\s', senha):
                OperacoesValidacao.adicionar_mensagens_erros('senha', "A senha não pode conter espaços em branco.", errors)

    @staticmethod
    def validar_nome(nome:str, errors:dict) -> None:
        '''
        Validações de Nome
        1. Nome deve conter apenas letras e espaços
        2. Nome deve ter pelo menos 10 caracteres
        3. Nome deve ter no máximo 100 caracteres
        '''
        if nome:
            if not OperacoesValidacao.contem_apenas_letras_e_espacos(nome):
                OperacoesValidacao.adicionar_mensagens_erros('nome', "O campo 'nome' deve conter apenas letras e espaços.", errors)
            if len(nome) < 10:
                    OperacoesValidacao.adicionar_mensagens_erros('nome', "O campo 'nome' deve ter pelo menos 10 caracteres.", errors)
            if len(nome) > 100:
                OperacoesValidacao.adicionar_mensagens_erros('nome', "O campo 'nome' deve ter no máximo 100 caracteres.", errors)
    
    @staticmethod
    def validar_telefone(telefone:str, errors:dict) -> None:
        '''
        Validações de Telefone
        1. Telefone deve ter exatamente 11 dígitos
        '''
        if telefone:
            if not re.match(r'^\d{11}$', telefone):
                OperacoesValidacao.adicionar_mensagens_erros('telefone', "O campo 'telefone' deve conter exatamente 11 dígitos.", errors)
    
    @staticmethod
    def validar_sexo(sexo:str, errors:dict) -> None:
        '''
        Validações de Sexo
        1. Sexo deve ser 'Masculino' ou 'Feminino'
        '''
        if sexo:
            if sexo not in ['Masculino', 'Feminino']:
                OperacoesValidacao.adicionar_mensagens_erros('sexo', "O campo 'sexo' deve ser 'Masculino' ou 'Feminino'.", errors)

    @staticmethod
    def validar_data_nascimento(data_nascimento:date, errors:dict) -> None:
        '''
        Validações de Data de Nascimento
        1. Data de nascimento deve ser uma data válida
        2. Data de nascimento não pode ser no futuro
        3. Data de nascimento deve ser de no máximo 120 anos
        4. Data de nascimento deve ser de no mínimo 18 anos
        '''
        if data_nascimento:
            if not isinstance(data_nascimento, date):
                OperacoesValidacao.adicionar_mensagens_erros('data_nascimento', "O campo 'data_nascimento' deve ser uma data válida.", errors)
            else:
                limite_maximo = date.today() - relativedelta(years=18)
                limite_minimo = date.today() - relativedelta(years=120)

                if data_nascimento > date.today():
                    OperacoesValidacao.adicionar_mensagens_erros('data_nascimento', "A data de nascimento não pode estar no futuro.", errors)
                if data_nascimento < limite_minimo:
                    OperacoesValidacao.adicionar_mensagens_erros('data_nascimento', "A idade máxima permitida é de 120 anos.", errors)
                if data_nascimento > limite_maximo:
                    OperacoesValidacao.adicionar_mensagens_erros('data_nascimento', "É necessário ter pelo menos 18 anos.", errors)    

    @staticmethod
    def validar_foto_perfil(foto_perfil, errors:dict) -> None:
        '''
        Validações de Foto de Perfil
        1. Foto de perfil deve ser uma imagem válida (jpg, jpeg, png)
        2. Tamanho máximo da foto de perfil é 5MB
        '''
        if foto_perfil:
            if not re.search(r'.*\.(jpg|jpeg|png)$', foto_perfil.name):
                OperacoesValidacao.adicionar_mensagens_erros('foto_perfil', "A foto de perfil deve ser uma imagem válida (jpg, jpeg, png).", errors)
            if foto_perfil.size > 5 * 1024 * 1024:
                OperacoesValidacao.adicionar_mensagens_erros('foto_perfil', "O tamanho máximo da foto de perfil é 5MB.", errors)
    
    @staticmethod
    def validar_observacao_status_parceria(observacao:str, status_parceria:str, errors:dict) -> None:
        '''
        Validações de Observação de Status de Parceria
        1. Observação é obrigatória quando o status de parceria é 'Aprovado' ou 'Reprovado'
        2. Observação deve ter pelo menos 10 caracteres
        3. Observação não pode ser muito longa (máximo de 500 caracteres)
        '''
        ValidacaoUsuario.validar_status_parceria(status_parceria, errors)
        if status_parceria in ['Aprovado', 'Reprovado']:
            if not observacao:
                OperacoesValidacao.adicionar_mensagens_erros('observacao_status_parceria', "A observação é obrigatória quando o status do parceiro é 'Aprovado' ou 'Reprovado'.", errors)
            else:
                if len(observacao) < 10:
                    OperacoesValidacao.adicionar_mensagens_erros('observacao_status_parceria', "A observação deve ter pelo menos 10 caracteres.", errors)
                if len(observacao) > 500:
                    OperacoesValidacao.adicionar_mensagens_erros('observacao_status_parceria', "A observação não pode ter mais de 500 caracteres.", errors)
    
    @staticmethod
    def validar_status_parceria(status_parceria:str, errors:dict) -> None:
        '''
        Validações de Status da Parceria
        1. Status da parceria deve estar 'Em Análise', 'Aprovado' ou 'Reprovado'
        '''
        if status_parceria not in ['Em Análise', 'Aprovado', 'Reprovado']:
            OperacoesValidacao.adicionar_mensagens_erros('status_parceria', "O status da parceria deve estar 'Em Análise', 'Aprovado' ou 'Reprovado'.", errors)

    @staticmethod
    def validar_cidade_estado(cidade_estado:CidadeEstado, errors:dict) -> None:
        '''
        Validações da Chave Estrangeira Cidade e Estado
        1. Cidade e Estado é obrigatório
        2. Cidade e Estado deve existir
        '''
        OperacoesValidacao.validar_foreign_key("cidade_estado", cidade_estado, "cidade e Estado", CidadeEstado, errors)
        
    @staticmethod
    def validar_usuario(usuario:Usuario, errors:dict) -> None:
        '''
        Validações da Chave Estrangeira Usuário
        1. Usuario é obrigatório
        2. Usuario deve existir
        3. Usuario não pode estar vinculado a um Rudiero ou a um Parceiro
        '''
        if OperacoesValidacao.validar_foreign_key("usuario", usuario, "usuário", Usuario, errors):
            if usuario.is_rudiero:
                OperacoesValidacao.adicionar_mensagens_erros('usuario', "O usuário já está vinculado a um Rudiero.", errors)
            if usuario.is_parceiro:
                OperacoesValidacao.adicionar_mensagens_erros('usuario', "O usuário já está vinculado a um Parceiro.", errors)

class ValidacaoCidadeEstado:
    @staticmethod
    def validar_cidade(cidade:str, errors:dict) -> None:
        '''
        Validações de Cidade
        1. Nome da cidade é obrigatório
        2. Nome da cidade deve conter apenas letras e espaços
        3. Nome da cidade deve ter pelo menos 3 caracteres
        4. Nome da cidade deve ter no máximo 50 caracteres
        '''
        if not cidade:
            OperacoesValidacao.adicionar_mensagens_erros('cidade', "O campo 'cidade' é obrigatório.", errors)
        else:
            if not OperacoesValidacao.contem_apenas_letras_e_espacos(cidade):
                OperacoesValidacao.adicionar_mensagens_erros('cidade', "O campo 'cidade' deve conter apenas letras e espaços.", errors)
            if len(cidade) < 3:
                OperacoesValidacao.adicionar_mensagens_erros('cidade', "O campo 'cidade' deve ter pelo menos 3 caracteres.", errors)
            if len(cidade) > 50:
                OperacoesValidacao.adicionar_mensagens_erros('cidade', "O campo 'cidade' deve ter no máximo 50 caracteres.", errors)
    
    @staticmethod
    def validar_estado(estado:str, errors:dict) -> None:
        '''
        Validações de Estado
        1. Sigla do estado é obrigatória
        2. Sigla do estado deve conter exatamente 2 letras maiúsculas
        '''
        if not estado:
            OperacoesValidacao.adicionar_mensagens_erros('estado', "O campo 'estado' é obrigatório.", errors)
        else:
            if not re.match(r'^[A-Z]{2}$', estado):
                OperacoesValidacao.adicionar_mensagens_erros('estado', "O campo 'estado' deve conter exatamente 2 letras maiúsculas.", errors)

class ValidacaoCategoria:
    @staticmethod
    def validar_nome_categoria(nome_categoria:str, errors:dict) -> None:
        '''
        Validações de Nome da Categoria
        1. Nome da categoria é obrigatório
        2. Nome da categoria deve ser único
        3. Nome da categoria deve conter apenas letras e espaços
        4. Nome da categoria deve ter pelo menos 5 caracteres
        5. Nome da categoria deve ter no máximo 20 caracteres
        '''
        if not nome_categoria:
            OperacoesValidacao.adicionar_mensagens_erros('nome_categoria', "O campo 'nome' é obrigatório.", errors)
        elif Categoria.objects.filter(nome=nome_categoria).exists():
            OperacoesValidacao.adicionar_mensagens_erros('nome_categoria', "Já existe uma categoria com esse nome.", errors)
        else:
            if not OperacoesValidacao.contem_apenas_letras_e_espacos(nome_categoria):
                OperacoesValidacao.adicionar_mensagens_erros('nome_categoria', "O campo 'nome' deve conter apenas letras e espaços.", errors)
            if len(nome_categoria) < 5:
                OperacoesValidacao.adicionar_mensagens_erros('nome_categoria', "O campo 'nome' deve ter pelo menos 5 caracteres.", errors)
            if len(nome_categoria) > 20:
                OperacoesValidacao.adicionar_mensagens_erros('nome_categoria', "O campo 'nome' deve ter no máximo 20 caracteres.", errors)

class ValidacaoTag:
    @staticmethod
    def validar_nome_tag(nome_tag:str, categoria:Categoria, errors:dict) -> None:
        '''
        Validações de Nome da Tag
        1. Nome da tag é obrigatório
        2. Não pode ter duas tags com o mesmo nome vinculadas a uma mesma categoria
        3. Nome da tag deve conter apenas letras e espaços
        4. Nome da tag deve ter pelo menos 5 caracteres
        5. Nome da tag deve ter no máximo 20 caracteres
        '''
        ValidacaoTag.validar_categoria(categoria, errors)
        if not nome_tag:
            OperacoesValidacao.adicionar_mensagens_erros('nome_tag', "O campo 'nome' é obrigatório.", errors)
        elif Tag.objects.filter(nome=nome_tag, categoria=categoria).exclude(pk=categoria.id).exists():
            OperacoesValidacao.adicionar_mensagens_erros('nome_tag', "Já existe uma tag com esse nome vinculada a esta categoria.", errors)
        else:
            if not OperacoesValidacao.contem_apenas_letras_e_espacos(nome_tag):
                OperacoesValidacao.adicionar_mensagens_erros('nome_tag', "O campo 'nome' deve conter apenas letras e espaços.", errors)
            if len(nome_tag) < 5:
                OperacoesValidacao.adicionar_mensagens_erros('nome_tag', "O campo 'nome' deve ter pelo menos 5 caracteres.", errors)
            if len(nome_tag) > 20:
                OperacoesValidacao.adicionar_mensagens_erros('nome_tag', "O campo 'nome' deve ter no máximo 20 caracteres.", errors)
    
    @staticmethod
    def validar_categoria(categoria:Categoria, errors:dict) -> None:
        '''
        Validações da Chave Estrangeira Categoria
        1. Categoria é obrigatória
        2. Categoria deve existir
        '''
        OperacoesValidacao.validar_foreign_key("categoria", categoria, "categoria", Categoria, errors)

class ValidacaoServico:
    @staticmethod
    def validar_cnpj(cnpj:str, errors:dict) -> None:
        '''
        Validações de CNPJ
        1. CNPJ é obrigatório
        2. CNPJ deve ser único
        3. CNPJ deve ter exatamente 14 dígitos
        '''
        if not cnpj:
            OperacoesValidacao.adicionar_mensagens_erros('cnpj', "O campo 'cnpj' é obrigatório.", errors)
        elif Servico.objects.filter(cnpj=cnpj).exists():
            OperacoesValidacao.adicionar_mensagens_erros('cnpj', "Já existe um serviço com esse 'cnpj'.", errors)
        elif not re.match(r'^\d{14}$', cnpj):
            OperacoesValidacao.adicionar_mensagens_erros('cnpj', "O campo 'cnpj' deve conter exatamente 14 dígitos.", errors)
    
    @staticmethod
    def validar_observacao_status_servico(observacao:str, status_servico:str, errors:dict) -> None:
        '''
        Validações de Observação de Status de Serviço
        1. Observação é obrigatória quando o status do serviço é 'Aprovado' ou 'Reprovado'
        2. Observação deve ter pelo menos 10 caracteres
        3. Observação não pode ser muito longa (máximo de 500 caracteres)
        '''
        ValidacaoServico.validar_status_servico(status_servico, errors)
        if status_servico in ['Aprovado', 'Reprovado']:
            if not observacao:
                OperacoesValidacao.adicionar_mensagens_erros('observacao_status_servico', "A observação é obrigatória quando o status do serviço é 'Aprovado' ou 'Reprovado'.", errors)
            else:
                if len(observacao) < 10:
                    OperacoesValidacao.adicionar_mensagens_erros('observacao_status_servico', "A observação deve ter pelo menos 10 caracteres.", errors)
                if len(observacao) > 500:
                    OperacoesValidacao.adicionar_mensagens_erros('observacao_status_servico', "A observação não pode ter mais de 500 caracteres.", errors)
    
    @staticmethod
    def validar_status_servico(status_servico:str, errors:dict) -> None:
        '''
        Validações de Status do Serviço
        1. Status do serviço deve ser 'Em Análise', 'Aprovado' ou 'Reprovado'
        '''
        if status_servico not in ['Em Análise', 'Aprovado', 'Reprovado']:
            OperacoesValidacao.adicionar_mensagens_erros('status_servico', "O status do serviço deve ser 'Em Análise', 'Aprovado' ou 'Reprovado'.", errors)
    
    @staticmethod
    def validar_nome_servico(nome_servico:str, errors:dict) -> None:
        '''
        Validações de Nome do Serviço
        1. Nome do serviço é obrigatório
        2. Nome do serviço deve conter apenas letras e espaços
        3. Nome do serviço deve ter pelo menos 10 caracteres
        4. Nome do serviço deve ter no máximo 100 caracteres
        '''
        if not nome_servico:
            OperacoesValidacao.adicionar_mensagens_erros('nome_servico', "O campo 'nome' é obrigatório.", errors)
        else:
            if not OperacoesValidacao.contem_apenas_letras_e_espacos(nome_servico):
                OperacoesValidacao.adicionar_mensagens_erros('nome_servico', "O campo 'nome' deve conter apenas letras e espaços.", errors)
            if len(nome_servico) < 10:
                OperacoesValidacao.adicionar_mensagens_erros('nome_servico', "O campo 'nome' deve ter pelo menos 10 caracteres.", errors)
            if len(nome_servico) > 100:
                OperacoesValidacao.adicionar_mensagens_erros('nome_servico', "O campo 'nome' deve ter no máximo 100 caracteres.", errors)
    
    @staticmethod
    def validar_descricao_servico(descricao_servico:str, errors:dict) -> None:
        '''
        Validações de Descrição do Serviço
        1. Descrição do serviço é obrigatória
        2. Descrição do serviço deve ter pelo menos 20 caracteres
        3. Descrição do serviço deve ter no máximo 500 caracteres
        '''
        if not descricao_servico:
            OperacoesValidacao.adicionar_mensagens_erros('descricao_servico', "O campo 'descrição' é obrigatório.", errors)
        else:
            if len(descricao_servico) < 20:
                OperacoesValidacao.adicionar_mensagens_erros('descricao_servico', "A descrição deve ter pelo menos 20 caracteres.", errors)
            if len(descricao_servico) > 500:
                OperacoesValidacao.adicionar_mensagens_erros('descricao_servico', "A descrição não pode ter mais de 500 caracteres.", errors)
        
    @staticmethod
    def validar_endereco_servico(endereco_servico:str, errors:dict) -> None:
        '''
        Validações de Endereço do Serviço
        1. Endereço do serviço é obrigatório
        2. Endereço do serviço deve ter pelo menos 10 caracteres
        3. Endereço do serviço deve ter no máximo 255 caracteres
        '''
        if not endereco_servico:
            OperacoesValidacao.adicionar_mensagens_erros('endereco', "O campo 'endereço' é obrigatório.", errors)
        else:
            if len(endereco_servico) < 10:
                OperacoesValidacao.adicionar_mensagens_erros('endereco', "O endereço deve ter pelo menos 10 caracteres.", errors)
            if len(endereco_servico) > 255:
                OperacoesValidacao.adicionar_mensagens_erros('endereco', "O endereço não pode ter mais de 255 caracteres.", errors)
    
    @staticmethod
    def validar_cep_servico(cep_servico:str, errors:dict) -> None:
        '''
        Validações de CEP do Serviço
        1. CEP do serviço é obrigatório
        2. CEP do serviço deve ter exatamente 8 dígitos
        '''
        if not cep_servico:
            OperacoesValidacao.adicionar_mensagens_erros('cep', "O campo 'cep' é obrigatório.", errors)
        elif not re.match(r'^\d{8}$', cep_servico):
            OperacoesValidacao.adicionar_mensagens_erros('cep', "O campo 'cep' deve conter exatamente 8 dígitos.", errors)
    
    @staticmethod
    def validar_capacidade_servico(capacidade_servico:int, errors:dict) -> None:
        '''
        Validações de Capacidade do Serviço
        1. Capacidade do serviço deve ser um número inteiro positivo
        '''
        if capacidade_servico is not None:
            if not isinstance(capacidade_servico, int) and capacidade_servico <= 0:
                OperacoesValidacao.adicionar_mensagens_erros('capacidade', "A capacidade deve ser um número inteiro positivo.", errors)
    
    @staticmethod
    def validar_codigo_servico(codigo_servico:str, errors:dict) -> None:
        '''
        Validações de Código do Serviço
        1. Código do serviço é obrigatório
        2. Código do servico é único
        3. Código do serviço deve conter # (inicio) e apenas letras maiúsculas e números (#A2J4LMN3P5)
        4. Código do serviço deve ter exatamente 10 caracteres
        '''
        if not codigo_servico:
            OperacoesValidacao.adicionar_mensagens_erros('codigo_servico', "O campo 'código' é obrigatório.", errors)
        elif Servico.objects.filter(codigo=codigo_servico).exists():
            OperacoesValidacao.adicionar_mensagens_erros('codigo_servico', "Já existe um serviço com esse 'código'.", errors)
        else:
            if not re.match(r'^#[A-Z0-9]+$', codigo_servico):
                OperacoesValidacao.adicionar_mensagens_erros('codigo_servico', "O campo 'código' deve conter # (inicio) e apenas letras maiúsculas e números.", errors)
            if len(codigo_servico) != 10:
                OperacoesValidacao.adicionar_mensagens_erros('codigo_servico', "O campo 'código' deve ter exatamente 10 caracteres.", errors)
    
    @staticmethod
    def validar_preco_servico(preco_minimo:Decimal, preco_maximo:Decimal, errors:dict) -> None:
        '''
        Validações de Preço do Serviço
        1. Preço mínimo e máximo são obrigatórios
        2. Preço mínimo e máximo devem ser números positivos maiores que zero
        3. Preço mínimo deve ser menor ou igual ao preço máximo
        '''
        if preco_minimo is None:
            OperacoesValidacao.adicionar_mensagens_erros('preco_minimo', "O campo 'preço mínimo' é obrigatório.", errors)
        elif preco_maximo is None:
            OperacoesValidacao.adicionar_mensagens_erros('preco_maximo', "O campo 'preço máximo' é obrigatório.", errors)
        else:
            if preco_minimo < 0:
                OperacoesValidacao.adicionar_mensagens_erros('preco_minimo', "O preço mínimo deve ser um valor maior ou igual a zero.", errors)
            if preco_maximo <= 0:
                OperacoesValidacao.adicionar_mensagens_erros('preco_maximo', "O preço máximo deve ser um valor maior que zero.", errors)
            if preco_minimo >= preco_maximo:
                OperacoesValidacao.adicionar_mensagens_erros('preco_minimo', "O preço mínimo deve ser menor que o preço máximo.", errors)
    
    @staticmethod
    def validar_parceiro(parceiro:Parceiro, errors:dict) -> None:
        '''
        Validações da Chave Estrangeira Parceiro
        1. Parceiro é obrigatório
        2. Parceiro deve existir
        '''
        OperacoesValidacao.validar_foreign_key("parceiro", parceiro, "parceiro", Parceiro, errors)

class ValidacaoHorario:
    @staticmethod
    def validar_dia_semana(dia_semana:str, errors:dict) -> None:
        '''
        Validações de Dia da Semana
        1. Dia da semana é obrigatório
        2. Dia da semana deve ser um dos dias válidos
        '''
        DIAS_VALIDOS = ['Segunda-Feira', 'Terça-Feira', 'Quarta-Feira', 'Quinta-Feira', 'Sexta-Feira', 'Sábado', 'Domingo']
        if not dia_semana:
            OperacoesValidacao.adicionar_mensagens_erros('dia_semana', "O campo 'dia da semana' é obrigatório.", errors)
        elif dia_semana not in DIAS_VALIDOS:
            OperacoesValidacao.adicionar_mensagens_erros('dia_semana', "O dia da semana deve ser Segunda-Feira, Terça-Feira, Quarta-Feira, Quinta-Feira, Sexta-Feira, Sábado ou Domingo.", errors)

    @staticmethod
    def validar_hora_inicio_fim(hora_inicio:time, hora_fim:time, errors:dict) -> None:
        '''
        Validações de Hora de Início e Fim
        1. Hora de início e fim são obrigatórias
        2. Hora de início e fim devem ser horários válidos
        3. Hora de início deve ser menor que a hora de fim
        '''
        if not hora_inicio:
            OperacoesValidacao.adicionar_mensagens_erros('hora_inicio', "O campo 'hora de início' é obrigatório.", errors)
        elif not hora_fim:
            OperacoesValidacao.adicionar_mensagens_erros('hora_fim', "O campo 'hora de fim' é obrigatório.", errors)
        else:
            if not isinstance(hora_inicio, time):
                OperacoesValidacao.adicionar_mensagens_erros('hora_inicio', "A hora de início deve ser um horário válido.", errors)
            if not isinstance(hora_fim, time):
                OperacoesValidacao.adicionar_mensagens_erros('hora_fim', "A hora de fim deve ser um horário válido.", errors)
            if hora_inicio >= hora_fim:
                OperacoesValidacao.adicionar_mensagens_erros('hora_inicio', "A hora de início deve ser menor que a hora de fim.", errors)
    
    @staticmethod
    def validar_servico(servico:Servico, errors:dict) -> None:
        '''
        Validações da Chave Estrangeira Serviço
        1. Serviço é obrigatório
        2. Serviço deve existir
        '''
        OperacoesValidacao.validar_foreign_key("servico", servico, "serviço", Servico, errors)

class ValidacaoImagemServico:
    @staticmethod
    def validar_imagem_servico(imagem_servico, errors:dict) -> None:
        '''
        Validações de Imagem do Serviço
        1. Imagem do serviço é obrigatória
        2. Imagem do serviço deve ser uma imagem válida (jpg, jpeg, png)
        3. Tamanho máximo da imagem do serviço é 5MB
        '''
        if not imagem_servico:
            OperacoesValidacao.adicionar_mensagens_erros('imagem_servico', "O campo 'imagem do serviço' é obrigatório.", errors)
        else:
            if not re.search(r'.*\.(jpg|jpeg|png)$', imagem_servico.name):
                OperacoesValidacao.adicionar_mensagens_erros('imagem_servico', "A imagem do serviço deve ser uma imagem válida (jpg, jpeg, png).", errors)
            if imagem_servico.size > 5 * 1024 * 1024:
                OperacoesValidacao.adicionar_mensagens_erros('imagem_servico', "O tamanho máximo da imagem do serviço é 5MB.", errors)
    
    @staticmethod
    def validar_servico(servico:Servico, errors:dict):
        '''
        Validações da Chave Estrangeira Serviço
        1. Serviço é obrigatório
        2. Serviço deve existir
        '''
        OperacoesValidacao.validar_foreign_key("servico", servico, "serviço", Servico, errors)

class ValidacaoLocalidade:
    @staticmethod
    def validar_nome_localidade(nome_localidade:str, errors:dict) -> None:
        '''
        Validações de Nome da Localidade
        1. Nome da localidade é obrigatório
        2. Nome da localidade deve conter apenas letras e espaços
        3. Nome da localidade deve ter pelo menos 10 caracteres
        4. Nome da localidade deve ter no máximo 100 caracteres
        '''
        if not nome_localidade:
            OperacoesValidacao.adicionar_mensagens_erros('nome_localidade', "O campo 'nome' é obrigatório.", errors)
        else:
            if not OperacoesValidacao.contem_apenas_letras_e_espacos(nome_localidade):
                OperacoesValidacao.adicionar_mensagens_erros('nome_localidade', "O campo 'nome' deve conter apenas letras e espaços.", errors)
            if len(nome_localidade) < 10:
                OperacoesValidacao.adicionar_mensagens_erros('nome_localidade', "O campo 'nome' deve ter pelo menos 10 caracteres.", errors)
            if len(nome_localidade) > 100:
                OperacoesValidacao.adicionar_mensagens_erros('nome_localidade', "O campo 'nome' deve ter no máximo 100 caracteres.", errors)
    
    @staticmethod
    def validar_descricao_localidade(descricao_localidade:str, errors:dict) -> None:
        '''
        Validações de Descrição da Localidade
        1. Descrição da localidade é obrigatória
        2. Descrição da localidade deve ter pelo menos 20 caracteres
        3. Descrição da localidade deve ter no máximo 500 caracteres
        '''
        if not descricao_localidade:
            OperacoesValidacao.adicionar_mensagens_erros('descricao_localidade', "O campo 'descrição' é obrigatório.", errors)
        else:
            if len(descricao_localidade) < 20:
                OperacoesValidacao.adicionar_mensagens_erros('descricao_localidade', "A descrição deve ter pelo menos 20 caracteres.", errors)
            if len(descricao_localidade) > 500:
                OperacoesValidacao.adicionar_mensagens_erros('descricao_localidade', "A descrição não pode ter mais de 500 caracteres.", errors)
    
    @staticmethod
    def validar_cidade_estado(cidade_estado:CidadeEstado, errors:dict) -> None:
        '''
        Validações da Chave Estrangeira Cidade e Estado
        1. Cidade e Estado é obrigatório
        2. Cidade e Estado deve existir
        '''
        OperacoesValidacao.validar_foreign_key("cidade_estado", cidade_estado, "cidade e Estado", CidadeEstado, errors)

class ValidacaoImagemLocalidade:
    @staticmethod
    def validar_imagem_localidade(imagem_localidade, errors:dict) -> None:
        '''
        Validações de Imagem da Localidade
        1. Imagem da localidade é obrigatória
        2. Imagem da localidade deve ser uma imagem válida (jpg, jpeg, png)
        3. Tamanho máximo da imagem da localidade é 5MB
        '''
        if not imagem_localidade:
            OperacoesValidacao.adicionar_mensagens_erros('imagem_localidade', "O campo 'imagem da localidade' é obrigatório.", errors)
        else:
            if not re.search(r'.*\.(jpg|jpeg|png)$', imagem_localidade.name):
                OperacoesValidacao.adicionar_mensagens_erros('imagem_localidade', "A imagem da localidade deve ser uma imagem válida (jpg, jpeg, png).", errors)
            if imagem_localidade.size > 5 * 1024 * 1024:
                OperacoesValidacao.adicionar_mensagens_erros('imagem_localidade', "O tamanho máximo da imagem da localidade é 5MB.", errors)
    
    @staticmethod
    def validar_localidade(localidade:Localidade, errors:dict) -> None:
        '''
        Validações da Chave Estrangeira Localidade
        1. Localidade é obrigatória
        2. Localidade deve existir
        '''
        OperacoesValidacao.validar_foreign_key("localidade", localidade, "localidade", Localidade, errors)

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
