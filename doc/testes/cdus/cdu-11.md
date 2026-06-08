# 📌 Testes Funcionais - CDU 11 - Gerenciar meus serviços

## 📋 Tabela de Testes Planejados

### 1.1 Visualizar Meus Serviços

| Nº | Usuário Logado | Fluxo ou ação | Tipo de usuário | Possui serviço | Resultado Esperado | Status | Observação |
|----|----------------|-----------------|----------------|-------------|--------------------|--------|------------|
| 01 | empresa_a | Acessar Perfil > Meus Serviços | Parceiro | Sim | ✅ Cards dos serviços do parceiro empresa_a são exibidos com sucesso | - | - |
| 02 | empresa_b | Acessar Perfil > Meus Serviços | Parceiro | Não | ✅ Exibe tela sem serviços | - | - |
| 03 | usuario_qualquer | Forçar acesso à URL de perfil de outro usuário do tipo parceiro | Qualquer um | Sim ou Não | ❌ Retorna erro 403 (Proibido) | - | - |
| 04 | empresa_a | parceiro entra no seu perfil e aparecem serviços de outro parceiro | Parceiro | Sim ou não | ❌ Erro de visualização | - | - |

<br>

## 🔎 Cobertura dos Testes por Requisitos

### 🎯 Planejados

> **4 Testes Planejados** \
> Valor de Cobertura: **33%**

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
