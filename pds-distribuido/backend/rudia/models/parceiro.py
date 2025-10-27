from django.db import models

# Importando modelos relacionados
from .usuario import Usuario

class Parceiro(Usuario):
    cnpj = models.CharField(max_length=14, unique=True)
    ativo = models.BooleanField(default=False)
    data_admissao = models.DateTimeField(blank=True, null=True)

    def __str__(self) -> str:
        return f"Parceiro: @{self.username} - Ativo: {"SIM" if self.ativo else "NÃO" }"
    
    class Meta:
        db_table = 'parceiro'
        ordering = ['username']
        verbose_name = 'Parceiro'
        verbose_name_plural = 'Parceiros'
