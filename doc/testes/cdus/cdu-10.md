# 📌 Testes Funcionais - CDU-010 - Gerenciar Meu Perfil

## 📋 Tabela de Testes Planejados

### 1.1 Visualizar Meu Perfil

| Nº | Usuário | Perfil do Usuário | Estado do Perfil | Resultado Esperado | Status | Observação |
|----|---------|-------------------|------------------|--------------------|--------|------------|
| 01 | rudiero_teste | Rudiero | Dados completos | ✅ Renderiza dashboard com nome, email e foto | - | - |
| 02 | parceiro_teste | Parceiro | Dados completos | ✅ Renderiza painel com informações da empresa | - | - |
| 03 | visitante | Nenhum | N/A | ❌ Acesso negado (Redireciona para /login) | - | - |
| 04 | rudiero_sem_foto | Rudiero | Sem avatar cadastrado | ✅ Renderiza perfil com placeholder/avatar padrão | - | - |
| 05 | parceiro_inativo | Parceiro | Conta suspensa | ❌ Exibe aviso de conta inativa/suspensa na view | - | - |

### 1.2 Atualizar Meu Perfil

| Nº | Usuário | Campo Alterado | Novo Valor | Resultado Esperado | Status | Observação |
|----|---------|----------------|------------|--------------------|--------|------------|
| 01 | rudiero_teste | Nome | "Marcos Dev" | ✅ Perfil atualizado com sucesso | - | - |
| 02 | rudiero_teste | Telefone | "84999999999" | ✅ Telefone atualizado com sucesso | - | - |
| 03 | rudiero_teste | Nome | (vazio) | ❌ Erro: Nome é obrigatório | - | O formulário deve travar via schema Zod |
| 04 | parceiro_teste | CNPJ | "97321847000100" | ❌ Erro: Campo bloqueado para edição | - | Regra: CNPJ não muda após o cadastro |
| 05 | rudiero_teste | Foto de Perfil | arquivo_png_2mb.png | ✅ Upload realizado e avatar atualizado | - | - |
| 06 | rudiero_teste | Foto de Perfil | arquivo_pdf.pdf | ❌ Erro: Formato inválido | - | Validação de MIME type da imagem |
| 07 | rudiero_teste | Foto de Perfil | imagem_gigante.jpg | ❌ Erro: Excede limite de tamanho (5MB) | - | Validação de payload no DRF |

<br>

## 🔎 Cobertura dos Testes por Requisitos

### 🎯 Planejados

> **12 Testes Planejados** \
> Valor de Cobertura: **100%**

### 🛠️ Implementados

> **0 Testes Implementados** \
> Valor de Cobertura: **0%**

### 🚀 Executados

> **12 Testes Executados (MANUALMENTE)** \
> Valor de Cobertura: **100%**

### ✅ Bem-Sucedidos

> **100 Testes Bem-Sucedidos** \
> Valor de Cobertura: **100%**
