from rudia.validacoes_modelos.operacoes_gerais import OperacoesValidacao
from django.core.exceptions import ValidationError
from rudia.models import Localidade, Servico, Roteiro
from django.db.models import QuerySet, Q
from django.db import transaction
from typing import Optional, List
from decimal import Decimal

class CriarRoteiroPersonalizadoService():
    @staticmethod
    def obter_localidades() -> QuerySet[Localidade]:
        return Localidade.objects.all()
    
    @staticmethod
    def filtrar_servicos(dados_filtro:dict) -> dict:
        quantidade_pessoas = dados_filtro["quantidade_pessoas"]
        localidade = Localidade.objects.filter(pk=dados_filtro.get("localidade")).first()

        # Divide os serviços por categoria e filtrados
        transportes = Servico.objects.filter(
            categoria__nome_categoria = "Transporte",
            status_servico = "Aprovado",
            cidade = localidade.cidade
        ).filter(
            Q(capacidade__gte=quantidade_pessoas) | Q(capacidade=None)
        )

        hospedagens = Servico.objects.filter(
            categoria__nome_categoria = "Hospedagem",
            status_servico = "Aprovado",
            cidade = localidade.cidade
        ).filter(
            Q(capacidade__gte=quantidade_pessoas) | Q(capacidade=None)
        )

        lazeres = Servico.objects.filter(
            categoria__nome_categoria = "Lazer",
            status_servico = "Aprovado",
            cidade = localidade.cidade
        ).filter(
            Q(capacidade__gte=quantidade_pessoas) | Q(capacidade=None)
        )

        alimentacoes = Servico.objects.filter(
            categoria__nome_categoria = "Alimentação",
            status_servico = "Aprovado",
            cidade = localidade.cidade
        ).filter(
            Q(capacidade__gte=quantidade_pessoas) | Q(capacidade=None)
        )

        contexto = {
            "transportes": transportes,
            "hospedagens": hospedagens,
            "lazeres": lazeres,
            "alimentacoes": alimentacoes,
        }

        return contexto
        
    
    @staticmethod
    def validar_dados(dados_roteiro: dict) -> None:
        errors = {}

        with transaction.atomic():
            # Validar Serviços
            servico_hospedagem = Servico.objects.filter(pk=dados_roteiro.get("servico_hospedagem")).first()
            servico_transporte = Servico.objects.filter(pk=dados_roteiro.get("servico_transporte")).first()
            servicos_alimentacao = Servico.objects.filter(pk__in=dados_roteiro.get("servicos_alimentacao", []))
            servicos_lazer = Servico.objects.filter(pk__in=dados_roteiro.get("servicos_lazer", []))

            todos_servicos = [servico for servico in (servico_hospedagem, servico_transporte) if servico] + list(servicos_alimentacao) + list(servicos_lazer)

            localidade = Localidade.objects.filter(pk=dados_roteiro.get("localidade")).first()
            quantidade_dias = dados_roteiro["quantidade_dias"]
            quantidade_pessoas = dados_roteiro["quantidade_pessoas"]

            CriarRoteiroPersonalizadoService.validar_servicos_roteiro(
                errors, 
                servico_hospedagem, 
                servico_transporte, 
                servicos_alimentacao, 
                servicos_lazer,
                todos_servicos,
                localidade,
                quantidade_dias,
                quantidade_pessoas
            )

            # Orçamento do Roteiro com base nos serviços escolhidos
            orcamento = CriarRoteiroPersonalizadoService.calcular_orcamento(todos_servicos, quantidade_dias)

            # Criando o Roteiro com os dados informados no formúlario
            roteiro = Roteiro(
                nome_roteiro = dados_roteiro["nome_roteiro"],
                descricao_roteiro = dados_roteiro["descricao_roteiro"],
                orcamento = orcamento,
                quantidade_pessoas = quantidade_pessoas,
                quantidade_dias = quantidade_dias,
                visibilidade = dados_roteiro["visibilidade"],
                rudiero = dados_roteiro["rudiero"],
                localidade = localidade,
            )

            # Validações dos atributos do Roteiro criado
            try:
                roteiro.full_clean()
            except ValidationError as dict_errors:
                OperacoesValidacao.adicionar_erros_de_validation_error(dict_errors, errors)

            # Se tiver erros retorna os erros para o template de cadastro
            if errors:
                raise ValidationError(errors)
            
            # Se não tiver erros salva no banco de dados o Roteiro e vincula os serviços
            roteiro.save()

            roteiro.servicos.set(todos_servicos)
    
    @staticmethod
    def calcular_orcamento(todos_servicos: List[Servico], quantidade_dias: Optional[int]) -> Decimal:
        total = Decimal("0")
        dias = quantidade_dias or 1

        for servico in todos_servicos:
            categoria = servico.categoria.nome_categoria.lower()
            # Custo único do transporte
            if "transporte" in categoria:
                total += servico.preco_medio
            # Custo por dia da hospedagem
            elif "hospedagem" in categoria:
                total += servico.preco_medio * dias
            # Custo da alimentação e lazer baseado em um soft (limite diario de 3 dias)
            else:
                total += servico.preco_medio * min(dias, 3)
        
        return total
    
    """ Valida regras de negócio dos serviços do roteiro. """
    @staticmethod
    def validar_servicos_roteiro(
            errors: dict,
            servico_hospedagem: Optional[Servico], 
            servico_transporte: Optional[Servico],
            servicos_alimentacao: QuerySet[Servico],
            servicos_lazer: QuerySet[Servico],
            todos_servicos: List[Servico],  
            localidade: Optional[Localidade], 
            quantidade_dias: Optional[int], 
            quantidade_pessoas: Optional[int]
        ) -> None:

        # Validar serviços obrigatórios (hospedagem e transporte)
        if not servico_hospedagem:
            OperacoesValidacao.adicionar_mensagens_erros("servico_hospedagem", "É necessário selecionar um serviço de hospedagem", errors)

        if not servico_transporte:
            OperacoesValidacao.adicionar_mensagens_erros("servico_transporte", "É necessário selecionar um serviço de transporte", errors)

        # 2. Validar se há pelo menos 1 serviço de alimentação e lazer
        if not servicos_alimentacao.exists():
            OperacoesValidacao.adicionar_mensagens_erros("servicos_alimentacao", "Selecione pelo menos um serviço de alimentação", errors)

        if not servicos_lazer.exists():
            OperacoesValidacao.adicionar_mensagens_erros("servicos_lazer", "Selecione pelo menos um serviço de lazer", errors)

        # 3. Verificar se os serviços pertencem à localidade escolhida
        if localidade:
            for servico in todos_servicos:
                if servico.cidade != localidade.cidade:
                    OperacoesValidacao.adicionar_mensagens_erros("servico", f"O serviço '{servico.nome_servico}' não pertence à cidade da localidade escolhida", errors)

        # 4. Verificar capacidade de pessoas
        if quantidade_pessoas:
            for servico in todos_servicos:
                if servico.capacidade and servico.capacidade < quantidade_pessoas:
                    OperacoesValidacao.adicionar_mensagens_erros("servico", f"O serviço '{servico.nome_servico}' não suporta {quantidade_pessoas} pessoas", errors)

        # 5. Regra de no máximo 3x quantidade_dias para alimentação e lazer
        if quantidade_dias:
            limite = 3 * quantidade_dias
            if servicos_alimentacao.count() > limite:
                OperacoesValidacao.adicionar_mensagens_erros("servicos_alimentacao", f"Você pode selecionar no máximo {limite} serviços de alimentação para {quantidade_dias} dia(s)", errors)

            if servicos_lazer.count() > limite:
                OperacoesValidacao.adicionar_mensagens_erros("servicos_lazer", f"Você pode selecionar no máximo {limite} serviços de lazer para {quantidade_dias} dias", errors)
