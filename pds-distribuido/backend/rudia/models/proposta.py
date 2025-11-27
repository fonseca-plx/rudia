from django.db import models

# Importando modelos relacionados
from .parceiro import Parceiro
from .servico import Servico

class Proposta(models.Model):
    class StatusProposta(models.TextChoices):
        EM_ANALISE = 'EA', 'Em Análise'
        APROVADA = 'AP', 'Aprovada'
        REPROVADA = 'RP', 'Reprovada'

    comentario_moderador = models.TextField(blank=True, null=True)
    status_proposta = models.CharField(max_length=2, choices=StatusProposta.choices, default=StatusProposta.EM_ANALISE)
    data_analise = models.DateTimeField(auto_now_add=True)
    parceiro = models.ForeignKey(Parceiro, on_delete=models.CASCADE, related_name='propostas_parceria', blank=True, null=True)
    servico = models.ForeignKey(Servico, on_delete=models.CASCADE, related_name='propostas_servico', blank=True, null=True)

    def __str__(self) -> str:
        return f"Análise da Proposta - {self.parceiro.username if self.parceiro else self.servico.nome} - Status: {self.get_status_proposta_display()}"

    class Meta:
        db_table = 'proposta'
        ordering = ['status_proposta', 'data_analise']
        verbose_name = 'Proposta'
        verbose_name_plural = 'Propostas'