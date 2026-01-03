from .servico_lista import ServicoListaSerializer
from .servico_detalhe import ServicoDetalheSerializer
from .categoria import CategoriaSerializer, CategoriaResumoSerializer
from .tag import TagSerializer
from .horario_funcionamento import HorarioFuncionamentoSerializer

__all__ = [
    'ServicoListaSerializer',
    'ServicoDetalheSerializer',
    'CategoriaSerializer',
    'CategoriaResumoSerializer',
    'TagSerializer',
    'HorarioFuncionamentoSerializer',
]
