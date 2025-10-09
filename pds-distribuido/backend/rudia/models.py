from django.contrib.auth.models import User
from django.db import models

class Usuario(User):
    nome = models.CharField(max_length=150)
    telefone = models.CharField(max_length=11, blank=True, null=True, unique=True)

    ''' Algumas Propriedades para Auxiliar no Manuseio do Usuário '''
    @property
    def is_rudiero(self) -> bool:
        return hasattr(self, 'rudiero')
    
    @property
    def is_parceiro(self) -> bool:
        return hasattr(self, 'parceiro')

    def __str__(self):
        return f'@{self.username}'

    class Meta:
        verbose_name = 'Usuário'
        verbose_name_plural = 'Usuários'
        ordering = ['username']