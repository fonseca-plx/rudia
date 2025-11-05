from django.db import models

# Importando modelos relacionados
from .usuario import Usuario

class Moderador(Usuario):
    class Genero(models.TextChoices):
        MASCULINO = 'M', 'Masculino'
        FEMININO = 'F', 'Feminino'
        OUTRO = 'O', 'Outro'
        PREFIRO_NAO_INFORMAR = 'N', 'Prefiro Não Informar'

    data_nascimento = models.DateField()
    genero = models.CharField(max_length=1, choices=Genero.choices, default=Genero.PREFIRO_NAO_INFORMAR)

    def __str__(self) -> str:
        return f"Moderador: @{self.username}"
    
    class Meta:
        db_table = 'moderador'
        ordering = ['username']
        verbose_name = 'Moderador'
        verbose_name_plural = 'Moderadores'
