from django.db import models
from django.contrib.auth.models import AbstractUser

class Usuario(AbstractUser):
    class TipoUsuario(models.TextChoices):
        RUDIERO = 'RUDIERO', 'Rudiero'
        PARCEIRO = 'PARCEIRO', 'Parceiro'
        MODERADOR = 'MODERADOR', 'Moderador'
        ADMINISTRADOR = 'ADMINISTRADOR', 'Administrador'
    
    nome = models.CharField(max_length=255)
    telefone = models.CharField(max_length=15, blank=True, null=True, unique=True)
    foto_perfil = models.ImageField(upload_to='fotos_perfil/', blank=True, null=True)
    url_instagram = models.URLField(blank=True, null=True, unique=True)
    url_facebook = models.URLField(blank=True, null=True, unique=True)
    url_x = models.URLField(blank=True, null=True, unique=True)
    url_tiktok = models.URLField(blank=True, null=True, unique=True)
    tipo_usuario = models.CharField(
        max_length=20,
        choices=TipoUsuario.choices,
        default=TipoUsuario.RUDIERO
    )

    REQUIRED_FIELDS = ['email', 'nome']

    def __str__(self) -> str:
        return f'@{self.username} ({self.get_tipo_usuario_display()})'
    
    class Meta:
        db_table = 'usuario'
        ordering = ['username']
        verbose_name = 'Usuário'
        verbose_name_plural = 'Usuários'