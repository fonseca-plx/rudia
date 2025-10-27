from django.db import models

class Endereco(models.Model):
    cep = models.CharField(max_length=8)
    logradouro = models.CharField(max_length=255)
    numero = models.CharField(max_length=10)
    complemento = models.CharField(max_length=255, blank=True, null=True)

    @property
    def cep_formatado(self) -> str:
        """Formata CEP como XXXXX-XXX"""
        if len(self.cep) == 8:
            return f'{self.cep[:5]}-{self.cep[5:]}'
        return self.cep
    
    @property
    def endereco_formatado(self) -> str:
        """Retorna endereço completo formatado"""
        complemento_str = f', {self.complemento}' if self.complemento else ''
        return f'{self.logradouro}, {self.numero}{complemento_str} - CEP: {self.cep_formatado}'

    def __str__(self) -> str:
        return f'{self.logradouro}, {self.numero} - {self.cep}'
    
    class Meta:
        db_table = 'endereco'
        ordering = ['logradouro', 'numero']
        verbose_name = 'Endereço'
        verbose_name_plural = 'Endereços'
        constraints = [
            models.UniqueConstraint(fields=['logradouro', 'numero'], 
            name='endereco_unico_logradouro_numero')
        ]
