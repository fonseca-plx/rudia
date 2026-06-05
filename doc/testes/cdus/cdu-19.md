# 📌 Testes Funcionais - CDU-019 - Gerenciar Minhas Viagens

## 📋 Tabela de Testes Planejados

### 1.1 Visualizar Minhas Viagens

| Nº | Usuário | Viagens Cadastradas | Viagem Selecionada | Resultado Esperado | Status | Observação |
|----|---------|---------------------|--------------------|--------------------|-------|-------------|
| 01 | Rudiero autenticado | 1 | Viagem ID 1 | ✅ Viagem exibida | - | - |
| 02 | Rudiero autenticado | 5 | Viagem ID 3 | ✅ Viagem exibida | - | - |
| 03 | Rudiero autenticado | 0 | - | ❌ Nenhuma viagem encontrada | - | - |
| 04 | Não autenticado     | 2 | Viagem ID 1 | ❌ Acesso negado | - | - |
| 05 | Rudiero autenticado | 2 | Viagem de outro usuário | ❌ Acesso negado | - | - |

### 1.2 Atualizar Viagem Personalizada

| Nº | ID Viagem | Destino | Dias | Viajantes | Hospedagem | Lazer | Alimentação | Transporte | Nome | Descrição | Visibilidade | Resultado Esperado | Status | Observação |
|----|-----------|---------|------|-----------|------------|-------|-------------|------------|------|-----------|--------------|--------------------|--------|------------|
| 01 | 1 | Natal | 5 | (adultos 2, crianças 1) | 1 | 1 | 1 | 1 | Rota Nordeste Atualizada | Planejamento atualizado da viagem | PUBLICO | ✅ Viagem atualizada com sucesso | - | - |
| 02 | 1 | (vazio) | 5 | (adultos 2, crianças 1) | 1 | 1 | 1 | 1 | Rota Nordeste Atualizada | Planejamento atualizado da viagem | PUBLICO | ❌ Destino obrigatório | - | - |
| 03 | 1 | ### | 5 | (adultos 2, crianças 1) | 1 | 1 | 1 | 1 | Rota Nordeste Atualizada | Planejamento atualizado da viagem | PUBLICO | ❌ Destino inválido | - | - |
| 04 | 1 | Natal | 0 | (adultos 2, crianças 1) | 1 | 1 | 1 | 1 | Rota Nordeste Atualizada | Planejamento atualizado da viagem | PUBLICO | ❌ Dias deve ser > 0 | - | - |
| 05 | 1 | Natal | -3 | (adultos 2, crianças 1) | 1 | 1 | 1 | 1 | Rota Nordeste Atualizada | Planejamento atualizado da viagem | PUBLICO | ❌ Dias inválido | - | - |
| 06 | 1 | Natal | 5 | (adultos 0, crianças 2) | 1 | 1 | 1 | 1 | Rota Nordeste Atualizada | Planejamento atualizado da viagem | PUBLICO | ❌ Mínimo 1 adulto | - | - |
| 07 | 1 | Natal | 5 | (adultos 0, crianças 0) | 1 | 1 | 1 | 1 | Rota Nordeste Atualizada | Planejamento atualizado da viagem | PUBLICO | ❌ Pelo menos 1 viajante | - | - |
| 08 | 1 | Natal | 5 | (adultos -1, crianças 1) | 1 | 1 | 1 | 1 | Rota Nordeste Atualizada | Planejamento atualizado da viagem | PUBLICO | ❌ Adultos inválido | - | - |
| 09 | 1 | Natal | 5 | (adultos 1, crianças -2) | 1 | 1 | 1 | 1 | Rota Nordeste Atualizada | Planejamento atualizado da viagem | PUBLICO | ❌ Crianças inválido | - | - |
| 10 | 1 | Natal | 5 | (adultos 2, crianças 1) | 0 | 1 | 1 | 1 | Rota Nordeste Atualizada | Planejamento atualizado da viagem | PUBLICO | ❌ Hospedagem obrigatória | - | - |
| 11 | 1 | Natal | 5 | (adultos 2, crianças 1) | 2 | 1 | 1 | 1 | Rota Nordeste Atualizada | Planejamento atualizado da viagem | PUBLICO | ❌ Apenas 1 hospedagem | - | - |
| 12 | 1 | Natal | 5 | (adultos 2, crianças 1) | 1 | 0 | 1 | 1 | Rota Nordeste Atualizada | Planejamento atualizado da viagem | PUBLICO | ❌ Mínimo 1 lazer | - | - |
| 13 | 1 | Natal | 5 | (adultos 2, crianças 1) | 1 | 1 | 0 | 1 | Rota Nordeste Atualizada | Planejamento atualizado da viagem | PUBLICO | ❌ Mínimo 1 alimentação | - | - |
| 14 | 1 | Natal | 5 | (adultos 2, crianças 1) | 1 | 1 | 1 | 0 | Rota Nordeste Atualizada | Planejamento atualizado da viagem | PUBLICO | ❌ Transporte obrigatório | - | - |
| 15 | 1 | Natal | 5 | (adultos 2, crianças 1) | 1 | 1 | 1 | 2 | Rota Nordeste Atualizada | Planejamento atualizado da viagem | PUBLICO | ❌ Apenas 1 transporte | - | - |
| 16 | 1 | Natal | 5 | (adultos 2, crianças 1) | 1 | 1 | 1 | 1 | ABCD | Planejamento atualizado da viagem | PUBLICO | ❌ Nome < 5 caracteres | - | - |
| 17 | 1 | Natal | 5 | (adultos 2, crianças 1) | 1 | 1 | 1 | 1 | ABCDE | Planejamento atualizado da viagem | PUBLICO | ✅ Viagem atualizada com sucesso | - | - |
| 18 | 1 | Natal | 5 | (adultos 2, crianças 1) | 1 | 1 | 1 | 1 | Viagem completa pelo interior do Rio Grande do Norte explorando cultura local, gastronomia típica e pontos turísticos históricos da região com roteiro complementar adicional excedente | Planejamento atualizado da viagem | PUBLICO | ❌ Nome > 150 caracteres | - | - |
| 19 | 1 | Natal | 5 | (adultos 2, crianças 1) | 1 | 1 | 1 | 1 | Plano Atualizado RN | Curta | PUBLICO | ❌ Descrição < 10 caracteres | - | - |
| 20 | 1 | Natal | 5 | (adultos 2, crianças 1) | 1 | 1 | 1 | 1 | Plano Atualizado RN | Descrição excedendo o limite máximo permitido pelo sistema através da inclusão de conteúdo adicional desnecessário que ultrapassa o tamanho aceito para armazenamento da informação da viagem e deve ser rejeitada pela validação do sistema | PUBLICO | ❌ Descrição > 500 caracteres | - | - |
| 21 | 1 | Natal | 5 | (adultos 2, crianças 1) | 1 | 1 | 1 | 1 | Plano Atualizado RN | Descrição válida para atualização | PRIVADO | ✅ Viagem atualizada com sucesso | - | - |
| 22 | 1 | Natal | 5 | (adultos 2, crianças 1) | 1 | 1 | 1 | 1 | Plano Atualizado RN | Descrição válida para atualização | (vazio) | ❌ Visibilidade inválida | - | - |
| 23 | 1 | Natal | 5 | (adultos 2, crianças 1) | 1 | 1 | 1 | 1 | Plano Atualizado RN | Descrição válida para atualização | AMIGOS | ❌ Visibilidade inválida | - | - |
| 24 | 999 | Natal | 5 | (adultos 2, crianças 1) | 1 | 1 | 1 | 1 | Plano Atualizado RN | Descrição válida para atualização | PUBLICO | ❌ Viagem não encontrada | - | - |
| 25 | 1 | Natal | 5 | (adultos 2, crianças 1) | 1 | 1 | 1 | 1 | Plano Atualizado RN | Descrição válida para atualização | PUBLICO | ✅ Atualização permitida para o proprietário | - | - |
| 26 | 1 | Natal | 5 | (adultos 2, crianças 1) | 1 | 1 | 1 | 1 | Plano Atualizado RN | Descrição válida para atualização | PUBLICO | ❌ Acesso negado para usuário não proprietário | - | - |

### 1.3 Deletar Viagem Personalizada

| Nº | Usuário | ID Viagem | Proprietário da Viagem | Resultado Esperado | Status | Observação |
|----|---------|-----------|------------------------| -------------------|--------|------------|
| 01 | Autenticado | 1 | Próprio usuário | ✅ Viagem removida | - | - |
| 02 | Autenticado | 999 | - | ❌ Viagem não encontrada | - | - |
| 03 | Não autenticado | 1 | Próprio usuário | ❌ Acesso negado | - | - |
| 04 | Autenticado | 2 | Outro usuário | ❌ Acesso negado | - | - |
| 05 | Autenticado | 1 | Próprio usuário | ✅ Exclusão confirmada| - | - |

<br>

## 🔎 Cobertura dos Testes por Requisitos

### 🎯 Planejados

> **36 Testes Planejados** \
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