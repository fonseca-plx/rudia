# 📌 Testes Funcionais - CDU 18 - Montar Cronograma de Viagem

## 📋 Tabela de Testes Planejados

| Nº | Dias da Viagem | Serviços da Viagem (Lazer e Alimentação) | Serviços Selecionados por Dia | Valor da Hospedagem | Valor Diário | Valor do Cronograma | Resultado Esperado | Status | Observação |
|----|----------------|------------------------------------------|-------------------------------|---------------------|--------------|---------------------|--------------------|--------|------------|
| 01 | 1 | 2 | Dia 1 (-1 Serviço (2X cd.) - R$ 20,00 cd.) | R$ 200,00 | Dia 1 (R$ 40,00) | R$ 240,00 | ❌ Quantidade de serviços selecionados negativa | - | - |
| 02 | 1 | 2 | Dia 1 (0 Serviços) | R$ 300,00 | Dia 1 (R$ 0,00) | R$ 300,00 | ✅ Cronograma Salvo com Sucesso | - | - |
| 03 | 1 | 2 | Dia 1 (2 Serviços (1X cd.) - R$ 200,00 cd.) | R$ 200,00 | Dia 1 (R$ 400,00) | R$ 600,00 | ✅ Cronograma Salvo com Sucesso | - | - |
| 04 | 1 | 2 | Dia 1 (3 Serviços (2X cd.) - R$ 100,00 cd.) | R$ 300,00 | Dia 1 (R$ 600,00) | R$ 900,00 | ❌ Quantidade de serviços selecionados excede a quantidade de serviços da viagem | - | - |
| 05 | 1 | 2 | Dia 1 (2 Serviços (=) (3X cd.) - R$ 100,00 cd.) | R$ 200,00 | Dia 1 (R$ 600,00) | R$ 800,00 | ❌ Dois serviços iguais selecionados no mesmo dia | - | - |
| 06 | 1 | 2 | Dia 1 (2 Serviços (0X cd.) - R$ 150,00 cd.) | R$ 300,00 | Dia 1 (R$ 0,00) | R$ 300,00 | ❌ Os serviços selecionados possuem 0 utilizações | - | - |
| 07 | 1 | 2 | Dia 1 (2 Serviços (1X cd.) - R$ 80,00 cd.) | R$ 200,00 | Dia 1 (R$ 160,00) | R$ 360,00 | ✅ Cronograma Salvo com Sucesso | - | - |
| 08 | 1 | 2 | Dia 1 (2 Serviços (3X cd.) - R$ 100,00 cd.) | R$ 300,00 | Dia 1 (R$ 600,00) | R$ 900,00 | ✅ Cronograma Salvo com Sucesso | - | - |
| 09 | 2 | 4 | Dia 1 (2 Serviços (3X cd.) - R$ 200,00 cd.), Dia 2 (1 Serviço (1X cd.) - R$ 100,00 cd.) | R$ 200,00 | Dia 1 (R$ 1300,00), Dia 2 (R$ 200,00) | R$ 1500,00 | ❌ Calculos diários equivocados | - | - |
| 10 | 2 | 4 | Dia 1 (1 Serviço (2X cd.) - R$ 75,00 cd.), Dia 2 (1 Serviço (1X cd.) - R$ 600,00 cd.) | R$ 300,00 | Dia 1 (R$ 150,00), Dia 2 (R$ 600,00) | R$ 1050,00 | ✅ Cronograma Salvo com Sucesso | - | - |
| 11 | 2 | 4 | Dia 1 (1 Serviço (2X cd.) - R$ 50,00 cd.), Dia 2 (2 Serviços (1X cd.) - R$ 50,00 cd.) | R$ 200,00 | Dia 1 (R$ 100,00), Dia 2 (R$ 100,00) | R$ 600,00 | ❌ Calculo do cronograma equivocado | - | - |
| 12 | 2 | 4 | Dia 1 (2 Serviços (2X cd.) - R$ 150,00 cd.), Dia 2 (0 Serviços) | R$ 300,00 | Dia 1 (R$ 600,00), Dia 2 (R$ 0,00) | R$ 900,00 | ✅ Cronograma Salvo com Sucesso | - | - |
| 13 | 2 | 4 | Dia 1 (3 Serviços (2X cd.) - R$ 200,00 cd.) | R$ 200,00 | Dia 1 (R$ 1200,00) | R$ 1400,00 | ❌ Não está sendo contabilizado todos os dias no cronograma | - | - |
| 14 | 2 | 4 | Dia 1 (1 Serviço de Hospedagem (2X cd.) - R$ 100,00 cd.), Dia 2 (0 Serviços) | R$ 300,00 | Dia 1 (R$ 200,00), Dia 2 (R$ 0,00) | R$ 500,00 | ❌ Foram selecionados serviços fora do escopo | - | - |
| 15 | 2 | 4 | Dia 1 (1 Serviço (= Dia 2) (2X cd.) - R$ 50,00 cd.), Dia 2 (1 Serviço (= Dia 1) (1X cd.) - R$ 50,00 cd.) | R$ 200,00 | Dia 1 (R$ 100,00), Dia 2 (R$ 50,00) | R$ 350,00 | ✅ Cronograma Salvo com Sucesso | - | - |

<br>

## 🔎 Cobertura dos Testes por Requisitos

### 🎯 Planejados

> **15 Testes Planejados** \
> Valor de Cobertura: **100%**

### 🛠️ Implementados

> **0 Testes Implementados** \
> Valor de Cobertura: **0%**

### 🚀 Executados

> [!WARNING]
> Não foi possivel executar os testes manuais devido a falta de implementação da funcionalidade no sistema

> **0 Testes Executados (MANUALMENTE)** \
> Valor de Cobertura: **0%**

### ✅ Bem-Sucedidos

> **0 Testes Bem-Sucedidos** \
> Valor de Cobertura: **0%**
