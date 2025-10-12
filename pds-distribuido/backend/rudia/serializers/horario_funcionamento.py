from rest_framework import serializers
from .servico import ServicoSerializer
from rudia.models import HorarioFuncionamento, Servico

class HorarioFuncionamentoSerializer(serializers.ModelSerializer):
    horario_abertura = serializers.TimeField(write_only=True)
    horario_abertura_formatado = serializers.ReadOnlyField()
    horario_fechamento = serializers.TimeField(write_only=True)
    horario_fechamento_formatado = serializers.ReadOnlyField()
    horario_formatado = serializers.ReadOnlyField()
    dia_semana = serializers.CharField(source='get_dia_semana_display', read_only=True)
    dia_semana_id = serializers.ChoiceField(
        choices=HorarioFuncionamento.DiaSemana.choices,
        write_only=True,
        source='dia_semana'
    )
    servico = ServicoSerializer(read_only=True)
    servico_id = serializers.PrimaryKeyRelatedField(
        queryset=Servico.objects.all(), write_only=True
    )

    class Meta:
        model = HorarioFuncionamento
        fields = ('id', 'hora_abertura', 'horario_abertura_formatado', 'hora_fechamento', 'horario_fechamento_formatado', 'horario_formatado', 'dia_semana', 'dia_semana_id' 'servico', 'servico_id')
