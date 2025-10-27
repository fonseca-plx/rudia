from django.db import models

# Importando modelos relacionados
from .servico import Servico
from .rudiero import Rudiero

class AvalicaoServico(models.Model):   
    nota = models.DecimalField(max_digits=2, decimal_places=1)
    comentario = models.TextField()
    data_avaliacao = models.DateTimeField(auto_now_add=True)
    servico = models.ForeignKey(Servico, on_delete=models.CASCADE, related_name='avaliacoes')
    rudiero = models.ForeignKey(Rudiero, on_delete=models.CASCADE, related_name='avaliacoes')

    def __str__(self):
        return f"Avaliação do Serviço {self.servico.nome}: {self.nota}"

    class Meta:
        db_table = 'avaliacao_servico'
        ordering = ['nota', 'servico__nome']
        verbose_name = 'Avaliação de Serviço'
        verbose_name_plural = 'Avaliações de Serviços'
