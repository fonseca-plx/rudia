from datetime import date

from django.core.exceptions import ValidationError
from django.db import models

from .usuario import Usuario


class Rudiero(Usuario):
    class Genero(models.TextChoices):
        MASCULINO = 'M', 'Masculino'
        FEMININO = 'F', 'Feminino'
        OUTRO = 'O', 'Outro'
        PREFIRO_NAO_INFORMAR = 'N', 'Prefiro Não Informar'

    data_nascimento = models.DateField()
    genero = models.CharField(max_length=1, choices=Genero.choices, default=Genero.PREFIRO_NAO_INFORMAR)

    def clean(self):
        super().clean()
        if self.data_nascimento and self.data_nascimento > date.today():
            raise ValidationError({
                'data_nascimento': 'A data de nascimento não pode estar no futuro.'
            })

    def save(self, *args, **kwargs):
        self.tipo_usuario = Usuario.TipoUsuario.RUDIERO
        super().save(*args, **kwargs)

    def __str__(self) -> str:
        return f'Rudiero: @{self.username}'

    class Meta:
        db_table = 'rudiero'
        ordering = ['username']
        verbose_name = 'Rudiero'
        verbose_name_plural = 'Rudieros'
