from django.db import models
from .roteiro import Roteiro
from .rudiero import Rudiero

class AvalicaoRoteiro(models.Model):   
    nota = models.DecimalField(max_digits=2, decimal_places=1)
    comentario = models.TextField(blank=True, null=True)
    data_avaliacao = models.DateTimeField(auto_now_add=True)
    roteiro = models.ForeignKey(Roteiro, on_delete=models.CASCADE, related_name='avaliacoes')
    rudiero = models.ForeignKey(Rudiero, on_delete=models.CASCADE, related_name='avaliacoes_roteiro')

    def __str__(self):
        return f"Avaliação do Roteiro da Viagem - {self.roteiro.viagem.nome}: {self.nota}"

    class Meta:
        db_table = 'avaliacao_roteiro'
        ordering = ['nota', 'roteiro__viagem__nome']
        verbose_name = 'Avaliação de Roteiro'
        verbose_name_plural = 'Avaliações de Roteiros'