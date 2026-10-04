from .categoria import CategoriaResumoSerializer, CategoriaSerializer
from .horario_funcionamento import HorarioFuncionamentoSerializer
from .servico_create import ServicoCreateSerializer
from .servico_detalhe import ServicoDetalheSerializer
from .servico_lista import ServicoListaSerializer
from .servico_resumo import ServicoResumoSerializer
from .tag import TagSerializer

__all__ = [
    'CategoriaResumoSerializer',
    'CategoriaSerializer',
    'HorarioFuncionamentoSerializer',
    'ServicoCreateSerializer',
    'ServicoDetalheSerializer',
    'ServicoListaSerializer',
    'ServicoResumoSerializer',
    'TagSerializer',
]
