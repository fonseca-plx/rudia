from django.db import models

'''
Usando o TextChoice nos Modelos e Validações
VALOR_CONSTANTE = valor_salvo_banco, label_valor
'''

# Sexo - Masculino (M), Feminino (F)
class SexoChoices(models.TextChoices):
    MASCULINO = 'M', 'Masculino'
    FEMININO = 'F', 'Feminino'

# Status de Aprovação de Parceria e Serviço - Em Análise, Aprovado, Reprovado
class StatusAprovacaoChoices(models.TextChoices):
    EM_ANALISE = 'Em Análise', 'Em Análise'
    APROVADO = 'Aprovado', 'Aprovado'
    REPROVADO = 'Reprovado', 'Reprovado'

# Dias da Semana:
# Segunda-Feira (Segunda), Terça-Feira (Terça), Quarta-Feira (Quarta), Quinta-Feira (Quinta), Sexta-Feira (Sexta),
# Sábado, Domingo
class DiaSemanaChoices(models.TextChoices):
    SEGUNDA = 'Segunda', 'Segunda-Feira'
    TERCA = 'Terça', 'Terça-Feira'
    QUARTA = 'Quarta', 'Quarta-Feira'
    QUINTA = 'Quinta', 'Quinta-Feira'
    SEXTA = 'Sexta', 'Sexta-Feira'
    SABADO = 'Sábado', 'Sábado'
    DOMINGO = 'Domingo', 'Domingo'
