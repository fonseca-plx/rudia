from rest_framework import serializers
from servicos.models import HorarioFuncionamento


class HorarioFuncionamentoSerializer(serializers.ModelSerializer):
    """Serializer para Horários de Funcionamento"""
    dia_semana_display = serializers.CharField(source='get_dia_semana_display', read_only=True)
    
    class Meta:
        model = HorarioFuncionamento
        fields = [
            'id',
            'dia_semana',
            'dia_semana_display',
            'hora_abertura',
            'hora_fechamento'
        ]
        read_only_fields = ['id']
