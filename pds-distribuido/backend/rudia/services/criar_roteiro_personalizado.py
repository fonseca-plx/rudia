from django.core.exceptions import ValidationError
from django.db.models import QuerySet, Q
from django.db import transaction
from typing import Optional, List
from decimal import Decimal
from datetime import date

# Importar modelos do projeto distribuído
from ..models import Cidade, Servico, Roteiro, Rudiero

class CriarRoteiroPersonalizadoService:
    
    @staticmethod
    def obter_cidades() -> QuerySet[Cidade]:
        """Obter cidades disponíveis (equivalente a localidades)"""
        return Cidade.objects.all()
    
    @staticmethod
    def filtrar_servicos(dados_filtro: dict) -> dict:
        """Filtrar serviços por categoria e critérios"""
        viajantes = dados_filtro["viajantes"]
        cidade = Cidade.objects.filter(pk=dados_filtro.get("cidade")).first()

        if not cidade:
            return {
                "transportes": Servico.objects.none(),
                "hospedagens": Servico.objects.none(), 
                "lazeres": Servico.objects.none(),
                "alimentacoes": Servico.objects.none(),
            }

        # Filtro base para serviços ativos da cidade
        filtro_base = Q(ativo=True, cidade=cidade)
        filtro_capacidade = Q(capacidade_maxima__gte=viajantes) | Q(capacidade_maxima__isnull=True)

        # Dividir serviços por categoria
        transportes = Servico.objects.filter(
            filtro_base & Q(categoria__nome="Transporte") & filtro_capacidade
        )

        hospedagens = Servico.objects.filter(
            filtro_base & Q(categoria__nome="Hospedagem") & filtro_capacidade
        )

        lazeres = Servico.objects.filter(
            filtro_base & Q(categoria__nome="Lazer") & filtro_capacidade
        )

        alimentacoes = Servico.objects.filter(
            filtro_base & Q(categoria__nome="Alimentação") & filtro_capacidade
        )

        return {
            "transportes": transportes,
            "hospedagens": hospedagens,
            "lazeres": lazeres,
            "alimentacoes": alimentacoes,
        }
    
    @staticmethod
    def calcular_orcamento(todos_servicos: List[Servico], dias: Optional[int]) -> Decimal:
        """Calcular orçamento total baseado nos serviços"""
        total = Decimal("0")
        quantidade_dias = dias or 1

        for servico in todos_servicos:
            categoria = servico.categoria.nome.lower()
            preco_medio = (servico.preco_minimo + servico.preco_maximo) / 2
            
            # Custo único do transporte
            if "transporte" in categoria:
                total += preco_medio
            # Custo por dia da hospedagem
            elif "hospedagem" in categoria:
                total += preco_medio * quantidade_dias
            # Custo limitado para alimentação e lazer
            else:
                total += preco_medio * min(quantidade_dias, 3)

        return total

    @staticmethod
    def validar_dados(dados_roteiro: dict) -> Roteiro:
        """Validar e criar roteiro (adaptado para API)"""
        errors = {}

        with transaction.atomic():
            # 1. Validar e obter Rudiero
            rudiero_id = dados_roteiro.get("rudiero")
            if not rudiero_id:
                errors.setdefault("rudiero", []).append("Rudiero é obrigatório")
            else:
                rudiero = Rudiero.objects.filter(pk=rudiero_id).first()
                if not rudiero:
                    errors.setdefault("rudiero", []).append(f"Rudiero com id {rudiero_id} não encontrado")

            # 2. Validar cidade
            cidade_id = dados_roteiro.get("cidade")
            if not cidade_id:
                errors.setdefault("cidade", []).append("Cidade é obrigatória")
            else:
                cidade = Cidade.objects.filter(pk=cidade_id).first()
                if not cidade:
                    errors.setdefault("cidade", []).append(f"Cidade com id {cidade_id} não encontrada")
            
            # Se já houver erros críticos, retornar antes de continuar
            if errors:
                raise ValidationError(errors)

            # 3. Validar serviços
            servico_hospedagem = Servico.objects.filter(pk=dados_roteiro.get("hospedagem")).first()
            servico_transporte = Servico.objects.filter(pk=dados_roteiro.get("transporte")).first()
            servicos_alimentacao = Servico.objects.filter(pk__in=dados_roteiro.get("alimentacao", []))
            servicos_lazer = Servico.objects.filter(pk__in=dados_roteiro.get("lazer", []))

            todos_servicos = [s for s in (servico_hospedagem, servico_transporte) if s] + list(servicos_alimentacao) + list(servicos_lazer)
            
            # 4. Calcular diferença de dias
            data_partida = dados_roteiro.get("data_partida")
            data_retorno = dados_roteiro.get("data_retorno")

            # Converter strings para date se necessário
            if isinstance(data_partida, str):
                data_partida = date.fromisoformat(data_partida)
            if isinstance(data_retorno, str):
                data_retorno = date.fromisoformat(data_retorno)

            quantidade_dias = (data_retorno - data_partida).days if data_partida and data_retorno else 1

            if quantidade_dias <= 0:
                errors.setdefault("data_retorno", []).append("Data de retorno deve ser posterior à data de partida")

            # 5. Validações de regras de negócio
            CriarRoteiroPersonalizadoService.validar_servicos_roteiro(
                errors,
                servico_hospedagem,
                servico_transporte,
                servicos_alimentacao,
                servicos_lazer,
                todos_servicos,
                cidade,
                quantidade_dias,
                dados_roteiro.get("viajantes")
            )

            # 6. Calcular orçamento
            orcamento = CriarRoteiroPersonalizadoService.calcular_orcamento(todos_servicos, quantidade_dias)

            print(errors)
            if errors:
                raise ValidationError(errors)

            # 8. Criar roteiro
            roteiro = Roteiro.objects.create(
                nome=dados_roteiro["nome"],
                descricao=dados_roteiro["descricao"],
                data_partida=data_partida,
                data_retorno=data_retorno,
                orcamento_total=orcamento,
                viajantes=dados_roteiro["viajantes"],
                visibilidade=dados_roteiro.get("visibilidade", Roteiro.Visibilidade.PRIVADO),
                rudiero=rudiero,
                cidade_destino=cidade,
            )

            # 9. Associar serviços
            roteiro.servicos.set(todos_servicos)
            
            return roteiro

    @staticmethod
    def validar_servicos_roteiro(
        errors: dict,
        servico_hospedagem: Optional[Servico],
        servico_transporte: Optional[Servico],
        servicos_alimentacao: QuerySet[Servico],
        servicos_lazer: QuerySet[Servico],
        todos_servicos: List[Servico],
        cidade: Optional[Cidade],
        quantidade_dias: Optional[int],
        viajantes: Optional[int]
    ) -> None:
        """Validar regras de negócio dos serviços"""
        
        # 1. Serviços obrigatórios
        if not servico_hospedagem:
            errors.setdefault("servico_hospedagem", []).append("É necessário selecionar um serviço de hospedagem")

        if not servico_transporte:
            errors.setdefault("servico_transporte", []).append("É necessário selecionar um serviço de transporte")

        # 2. Pelo menos 1 serviço de alimentação e lazer
        if not servicos_alimentacao.exists():
            errors.setdefault("servicos_alimentacao", []).append("Selecione pelo menos um serviço de alimentação")

        if not servicos_lazer.exists():
            errors.setdefault("servicos_lazer", []).append("Selecione pelo menos um serviço de lazer")

        # 3. Serviços da mesma cidade
        if cidade:
            for servico in todos_servicos:
                if servico.cidade != cidade:
                    errors.setdefault("servicos", []).append(f"O serviço '{servico.nome}' não pertence à cidade escolhida")

        # 4. Capacidade de pessoas
        if viajantes:
            for servico in todos_servicos:
                if servico.capacidade_maxima and servico.capacidade_maxima < viajantes:
                    errors.setdefault("servicos", []).append(f"O serviço '{servico.nome}' não suporta {viajantes} pessoas")

        # 5. Limite de serviços por dias
        if quantidade_dias:
            limite = 3 * quantidade_dias
            if servicos_alimentacao.count() > limite:
                errors.setdefault("servicos_alimentacao", []).append(f"Máximo {limite} serviços de alimentação para {quantidade_dias} dias")

            if servicos_lazer.count() > limite:
                errors.setdefault("servicos_lazer", []).append(f"Máximo {limite} serviços de lazer para {quantidade_dias} dias")