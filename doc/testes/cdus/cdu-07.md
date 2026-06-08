# 📌 Testes Funcionais - CDU-007 - Auto Cadastro

## 📋 Tabela de Testes Planejados

### 1.1 Fluxo Principal de Cadastro

| Nome de usuário | Nome | Email | Senha | Confirmação de senha | Resultado Esperado | Resultado Obtido | Situação |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| anasilva | Ana Silva | ana@email.com | SenhaForte1! | SenhaForte1! | Cadastro realizado com sucesso. | - | - |
| joaopaulo | João Paulo | joao@email.com | SenhaForte1! | SenhaForte1! | Erro (Nome de usuário já está em uso). | - | - |
| mariacosta | Maria Costa | ana@email.com | SenhaForte1! | SenhaForte1! | Erro (E-mail já cadastrado). | - | - |
| alex_valido | Al | alex@email.com | SenhaForte1! | SenhaForte1! | Erro (Nome não atinge limite mínimo). | - | - |
| beto | Beto Carlos | beto@email.com | SenhaForte1! | SenhaForte1! | Erro (Nome de usuário não atinge limite mínimo). | - | - |
| username12345678 | Nome Válido | teste@email.com | SenhaForte1! | SenhaForte1! | Erro (Nome de usuário excedeu limite). | - | - |
| carlos_b | Carlos B. | carlos@email.com | Senha@1 | Senha@1 | Erro (Senha não atinge limite mínimo). | - | - |
| carlos_b | Carlos B. | carlos@email.com | senhafraca1 | senhafraca1 | Erro (Senha fora do padrão exigido). | - | - |
| diana_t | Diana T. | diana@email.com | SenhaForte1! | SenhaForte2@ | Erro (Senhas não coincidem). | - | - |
| Vazio | UI Teste | ui@email.com | SenhaForte1! | SenhaForte1! | Erro (Nome de usuário é obrigatório). | - | - |
| uiteste | Vazio | ui@email.com | SenhaForte1! | SenhaForte1! | Erro (Nome é obrigatório). | - | - |
| uiteste | UI Teste | Vazio | SenhaForte1! | SenhaForte1! | Erro (E-mail é obrigatório). | - | - |
| uiteste | UI Teste | ui@email.com | Vazio | SenhaForte1! | Erro (Senha é obrigatória). | - | - |
| uiteste | UI Teste | ui@email.com | SenhaForte1! | Vazio | Erro (Confirmação obrigatória/Senhas não coincidem). | - | - |

<br>

## 🔎 Cobertura dos Testes por Requisitos

### 🎯 Planejados

> **14 Testes Planejados** \
> Valor de Cobertura: **100%**

### 🛠️ Implementados

> **0 Testes Implementados** \
> Valor de Cobertura: **0%**

### 🚀 Executados

> **0 Testes Executados (MANUALMENTE)** \
> Valor de Cobertura: **0%**

### ✅ Bem-Sucedidos

> **0 Testes Bem-Sucedidos** \
> Valor de Cobertura: **0%**