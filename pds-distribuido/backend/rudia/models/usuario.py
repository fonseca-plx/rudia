from django.db import models
from django.contrib.auth.models import AbstractUser

class Usuario(AbstractUser):
    nome = models.CharField(max_length=255)
    telefone = models.CharField(max_length=15, blank=True, null=True, unique=True)
    foto_perfil = models.ImageField(upload_to='fotos_perfil/', blank=True, null=True)
    url_instagram = models.URLField(blank=True, null=True, unique=True)
    url_facebook = models.URLField(blank=True, null=True, unique=True)
    url_x = models.URLField(blank=True, null=True, unique=True)
    url_tiktok = models.URLField(blank=True, null=True, unique=True)

    # Sobrescrevendo os campos ManyToMany do AbstractUser para adicionar related_name
    groups = models.ManyToManyField(
        'auth.Group',
        verbose_name='groups',
        blank=True,
        related_name='usuario_set',
        related_query_name='usuario'
    )
    user_permissions = models.ManyToManyField(
        'auth.Permission',
        verbose_name='user permissions',
        blank=True,
        related_name='usuario_set',
        related_query_name='usuario'
    )

    def __str__(self) -> str:
        return f'@{self.username}'
    
    class Meta:
        db_table = 'usuario'
        ordering = ['username']
        verbose_name = 'Usuário'
        verbose_name_plural = 'Usuários'
       