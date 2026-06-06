# 📌 Testes Funcionais - CDU 08 - Abrir Sessão

## 📋 Tabela de Testes Planejados

| Nº | Email | Senha | Resultado Esperado | Status | Observação |
|----|-------|-------|--------------------|--------|------------|
| 01 | usuarioteste@teste.com | SenhaForte123! | Autenticação realizada com sucesso e uma nova sessão é iniciada | ✅ Bem Sucedido | O usuário é redirecionado para a homepage e no header é possível visualizar seu avatar de usuário ao lado do botão "sair" |
| 02 |  | SenhaForte123! | Erro (Campo de email vazio) | ✅ Bem Sucedido | Uma mensagem de erro inline é exibida logo abaixo do campo de texto de e-mail com a mensagem "Informe o seu E-mail para acessar a conta." |
| 03 | usuarioteste@teste.com |  | Erro (Campo de senha vazio) | ✅ Bem Sucedido | Uma mensagem de erro inline é exibida logo abaixo do campo de texto de senha com a mensagem "Informe sua Senha para acessar a conta." |
| 04 |   |  | Erro (Campos de senha e email vazios) | ✅ Bem Sucedido | São exibidas as duas mensagens de erro inline: "Informe o seu E-mail para acessar a conta." e "Informe sua Senha para acessar a conta."|

<br>

## 🔎 Cobertura dos Testes por Requisitos

### 🎯 Planejados

> **4 Testes Planejados** \
> Valor de Cobertura: **100%**

### 🛠️ Implementados

> **0 Testes Implementados** \
> Valor de Cobertura: **0%**

### 🚀 Executados

> **4 Testes Executados (MANUALMENTE)** \
> Valor de Cobertura: **100%**

### ✅ Bem-Sucedidos

> **4 Testes Bem-Sucedidos** \
> Valor de Cobertura: **100%**
