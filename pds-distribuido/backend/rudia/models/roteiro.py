from django.db import models

# Importando modelos relacionados
from .rudiero import Rudiero
from .cidade import Cidade
from .servico import Servico

class Roteiro(models.Model):
    class Visibilidade(models.TextChoices):
        PUBLICO = 'PUBLICO', 'Público'
        PRIVADO = 'PRIVADO', 'Privado'

    nome = models.CharField(max_length=150)
    descricao = models.TextField()
    data_partida = models.DateField()
    data_retorno = models.DateField()
    orcamento_total = models.DecimalField(max_digits=10, decimal_places=2)
    viajantes = models.PositiveIntegerField(default=1)
    visibilidade = models.CharField(max_length=10, choices=Visibilidade.choices, default=Visibilidade.PRIVADO)
    avaliacao_geral = models.DecimalField(max_digits=2, decimal_places=1, default=0.0)
    data_criacao = models.DateTimeField(auto_now_add=True)
    rudiero = models.ForeignKey(Rudiero, on_delete=models.CASCADE, related_name='roteiros')
    cidade_destino = models.OneToOneField(Cidade, on_delete=models.CASCADE, related_name='roteiro_destino')
    servicos = models.ManyToManyField(Servico, related_name='roteiros')
    
    def __str__(self):
        return f'{self.nome} - @{self.rudiero.username}'
    
    class Meta:
        db_table = 'roteiro'
        ordering = ['-data_criacao']
        verbose_name = 'Roteiro'
        verbose_name_plural = 'Roteiros'
