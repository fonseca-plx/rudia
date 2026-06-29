# Cobertura de Testes por Requisitos

Este documento apresenta a cobertura dos testes funcionais em relação aos requisitos funcionais do sistema, permitindo acompanhar o estado da validação de cada funcionalidade implementada.

---

# Visão Geral da Cobertura

Atualmente o projeto possui **10 Requisitos Funcionais (RFs)** identificados, distribuídos entre os principais Casos de Uso do sistema.

Até o momento foram planejados **179 casos de teste funcionais**, dos quais **126 já foram executados**, resultando em **110 testes aprovados**.

## Resumo Geral

| Métrica                        |   Valor |
| ------------------------------ | ------: |
| Requisitos Funcionais Mapeados |  **10** |
| Requisitos Concluídos          |   **6** |
| Requisitos Pendentes           |   **4** |
| Casos de Teste Planejados      | **179** |
| Casos de Teste Executados      | **126** |
| Casos de Teste Aprovados       | **110** |

---

# Indicadores de Cobertura

| Indicador                             |  Cobertura |
| ------------------------------------- | ---------: |
| Requisitos Planejados                 |   **100%** |
| Requisitos Implementados              |    **60%** |
| Casos de Teste Executados             | **70,39%** |
| Casos de Teste Aprovados              | **61,45%** |
| Taxa de Sucesso dos Testes Executados | **87,30%** |

> A taxa de sucesso considera apenas os testes efetivamente executados.

---

# Cobertura por Requisito

| ID   | Requisito                         | Caso de Uso            | Situação     |
| ---- | --------------------------------- | ---------------------- | ------------ |
| RF01 | Realizar Auto Cadastro de Rudiero | CDU 07                 | ✅ Concluído |
| RF02 | Submeter Proposta de Parceria     | CDU 04                 | ✅ Concluído |
| RF03 | Submeter Proposta de Serviço      | CDU 03                 | ✅ Concluído |
| RF04 | Realizar Login                    | CDU 08                 | ✅ Concluído |
| RF05 | Personalizar Perfil               | CDU 10                 | ❌ Pendente  |
| RF06 | Criar Viagem Personalizada        | CDU 01                 | ✅ Concluído |
| RF07 | Montar Cronograma de Viagem       | CDU 18                 | ❌ Pendente  |
| RF08 | Filtrar e Ordenar Conteúdos       | CDU 01, CDU 11, CDU 19 | ✅ Concluído |
| RF09 | Analisar Proposta de Parceria     | CDU 06                 | ❌ Pendente  |
| RF10 | Analisar Proposta de Serviço      | CDU 05                 | ❌ Pendente  |

---

# Distribuição dos Requisitos

| Situação      | Quantidade |
| ------------- | ---------: |
| ✅ Concluídos |      **6** |
| ❌ Pendentes  |      **4** |

Isso representa uma cobertura de **60% dos requisitos funcionais** previstos para o sistema.

---

# Relatórios de Cobertura por Caso de Uso

Cada Caso de Uso possui um relatório específico contendo:

- requisitos cobertos;
- cenários de teste;
- casos de teste planejados;
- casos executados;
- evidências de execução;
- resultados obtidos.

## Casos de Uso

- [CDU 01 - Criar Viagem Personalizada](./cdus-cobertos/cdu-01.md)
- [CDU 03 - Submeter Proposta de Serviço](./cdus-cobertos/cdu-03.md)
- [CDU 07 - Realizar Auto Cadastro de Rudiero](./cdus-cobertos/cdu-07.md)
- [CDU 08 - Abrir Sessão](./cdus-cobertos/cdu-08.md)
- [CDU 10 - Gerenciar Perfil](./cdus-cobertos/cdu-10.md)
- [CDU 11 - Gerenciar Meus Serviços](./cdus-cobertos/cdu-11.md)
- [CDU 18 - Montar Cronograma de Viagem](./cdus-cobertos/cdu-18.md)
- [CDU 19 - Gerenciar Minhas Viagens](./cdus-cobertos/cdu-19.md)
