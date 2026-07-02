---
title: Relatório de Cobertura de Testes
data: 2026-06-08
versao: 1.0
---

# Relatório de Cobertura de Testes

**Projeto:** Rudiá  
**Componente:** Backend (Django + DRF)  
**Ferramenta:** coverage.py 7.14.1  
**Relatório base:** `htmlcov/index.html`  
**Gerado em:** 2026-06-08 11:09 -0300

---

## Sumário

1. [Resumo Executivo](#1-resumo-executivo)
2. [Panorama Geral](#2-panorama-geral)
3. [Cobertura por App](#3-cobertura-por-app)
4. [Cobertura por Camada](#4-cobertura-por-camada)
5. [Arquivos Críticos](#5-arquivos-críticos)
6. [Recomendações](#6-recomendações)
7. [Anexos](#7-anexos)

---

## 1. Resumo Executivo

| Indicador | Valor |
|-----------|-------|
| **Testes executados** | 219 |
| **Testes aprovados** | 205 |
| **Cobertura global** | **87%** |
| **Statements totais** | **3.471** |
| **Statements descobertos** | **452** |

O relatório aponta cobertura global de **87%**, com **452** statements descobertos em **3.471** statements analisados. O principal ponto de atenção é a camada de views, que concentra **306** statements descobertos e cobertura agregada de **33%**.

---

## 2. Panorama Geral

### 2.1 Cobertura por App

```
avaliacoes   ██████████████████████████░░░░░░░░ 76%
servicos     ███████████████████████████░░░░░░░ 78%
manage.py    ████████████████████████████░░░░░░ 82%
usuarios     ███████████████████████████████░░░ 90%
localizacao  ███████████████████████████████░░░ 91%
viagem       ████████████████████████████████░░ 94%
moderacao    ████████████████████████████████░░ 95%
core         █████████████████████████████████░ 98%
──────────────────────────────────────────────────────
TOTAL        ██████████████████████████████░░░░ 87%
```

### 2.2 Distribuição das Linhas Descobertas

| App | Statements | Miss | Cobertura | % do Total de Miss |
|-----|-----------:|-----:|:---------:|:------------------:|
| avaliacoes | 240 | 57 | 76% | 12,6% |
| servicos | 866 | 193 | 78% | 42,7% |
| manage.py | 11 | 2 | 82% | 0,4% |
| usuarios | 1.052 | 106 | 90% | 23,5% |
| localizacao | 554 | 50 | 91% | 11,1% |
| viagem | 664 | 41 | 94% | 9,1% |
| moderacao | 43 | 2 | 95% | 0,4% |
| core | 41 | 1 | 98% | 0,2% |
| **Total** | **3.471** | **452** | **87%** | **100%** |

---

## 3. Cobertura por App

### 3.1 `avaliacoes` — 76%

| Arquivo | Cobertura | Statements | Miss |
|---------|:---------:|-----------:|-----:|
| `views/avaliacao.py` | **18%** | 62 | 51 |
| `serializers/avaliacao.py` | 91% | 65 | 6 |
| `tests/test_serializers.py` | 100% | 39 | 0 |
| `tests/test_models.py` | 100% | 30 | 0 |
| `models/avaliacao.py` | 100% | 21 | 0 |
| `migrations/0001_initial.py` | 100% | 6 | 0 |
| `apps.py` | 100% | 4 | 0 |
| `urls.py` | 100% | 4 | 0 |
| `admin.py` | 100% | 3 | 0 |
| `models/__init__.py` | 100% | 2 | 0 |
| `serializers/__init__.py` | 100% | 2 | 0 |
| `views/__init__.py` | 100% | 2 | 0 |

### 3.2 `servicos` — 78%

| Arquivo | Cobertura | Statements | Miss |
|---------|:---------:|-----------:|-----:|
| `views/servico.py` | **13%** | 170 | 148 |
| `views/tag.py` | **50%** | 18 | 9 |
| `permissions.py` | **50%** | 6 | 3 |
| `serializers/servico_lista.py` | **59%** | 29 | 12 |
| `views/categoria.py` | **60%** | 15 | 6 |
| `tests/serializers/test_servico_detalhe_serializer.py` | 91% | 82 | 7 |
| `models/imagem_servico.py` | 92% | 13 | 1 |
| `serializers/categoria.py` | 93% | 15 | 1 |
| `serializers/servico_resumo.py` | 94% | 17 | 1 |
| `serializers/servico_detalhe.py` | 95% | 56 | 3 |
| `serializers/servico_create.py` | 98% | 51 | 1 |
| `tests/serializers/test_servico_create_serializer.py` | 99% | 86 | 1 |
| `tests/models/test_servico_model.py` | 100% | 49 | 0 |
| `tests/serializers/test_horario_funcionamento_serializer.py` | 100% | 40 | 0 |
| `models/servico.py` | 100% | 31 | 0 |
| `tests/models/test_horario_funcionamento_model.py` | 100% | 31 | 0 |
| `tests/models/test_tag_model.py` | 100% | 29 | 0 |
| `models/horario_funcionamento.py` | 100% | 22 | 0 |
| `tests/models/test_categoria_model.py` | 100% | 22 | 0 |
| `models/tag.py` | 100% | 14 | 0 |
| `serializers/horario_funcionamento.py` | 100% | 14 | 0 |
| `models/categoria.py` | 100% | 10 | 0 |
| `serializers/__init__.py` | 100% | 8 | 0 |
| `admin.py` | 100% | 7 | 0 |
| `serializers/tag.py` | 100% | 7 | 0 |
| `migrations/0001_initial.py` | 100% | 6 | 0 |
| `models/__init__.py` | 100% | 6 | 0 |
| `apps.py` | 100% | 4 | 0 |
| `urls.py` | 100% | 4 | 0 |
| `views/__init__.py` | 100% | 4 | 0 |

### 3.3 `manage.py` — 82%

| Arquivo | Cobertura | Statements | Miss |
|---------|:---------:|-----------:|-----:|
| `manage.py` | 82% | 11 | 2 |

### 3.4 `usuarios` — 90%

| Arquivo | Cobertura | Statements | Miss |
|---------|:---------:|-----------:|-----:|
| `views/auth.py` | **53%** | 38 | 18 |
| `views/registro.py` | **54%** | 48 | 22 |
| `serializers/auth/login.py` | **55%** | 20 | 9 |
| `serializers/parceiro.py` | **67%** | 60 | 20 |
| `permissions.py` | **69%** | 16 | 5 |
| `models/usuario.py` | **76%** | 37 | 9 |
| `tests/serializers/teste_parceiro_serializer.py` | 89% | 45 | 5 |
| `tests/models/test_rudiero.py` | 91% | 57 | 5 |
| `tests/models/test_usuario.py` | 94% | 82 | 5 |
| `serializers/usuario.py` | 95% | 44 | 2 |
| `serializers/rudiero.py` | 96% | 49 | 2 |
| `tests/serializers/test_rudiero_detalhe_serializer.py` | 97% | 77 | 2 |
| `tests/serializers/test_usuario_detalhe_serializer.py` | 97% | 65 | 2 |
| `tests/serializers/test_rudiero_registro_serializer.py` | 100% | 103 | 0 |
| `tests/serializers/test_usuario_registro_serializer.py` | 100% | 93 | 0 |
| `tests/serializers/test_usuario_atualizacao_serializer.py` | 100% | 67 | 0 |
| `tests/serializers/test_rudiero_resumo_serializer.py` | 100% | 40 | 0 |
| `tests/models/teste_parceiro.py` | 100% | 36 | 0 |
| `models/rudiero.py` | 100% | 20 | 0 |
| `models/parceiro.py` | 100% | 18 | 0 |
| `migrations/0001_initial.py` | 100% | 10 | 0 |
| `admin.py` | 100% | 5 | 0 |
| `urls.py` | 100% | 5 | 0 |
| `apps.py` | 100% | 4 | 0 |
| `models/__init__.py` | 100% | 4 | 0 |
| `serializers/__init__.py` | 100% | 4 | 0 |
| `views/__init__.py` | 100% | 3 | 0 |
| `serializers/auth/__init__.py` | 100% | 2 | 0 |

### 3.5 `localizacao` — 91%

| Arquivo | Cobertura | Statements | Miss |
|---------|:---------:|-----------:|-----:|
| `views/cidade.py` | **40%** | 25 | 15 |
| `views/estado.py` | **46%** | 26 | 14 |
| `serializers/imagem_cidade.py` | **56%** | 36 | 16 |
| `models/imagem_cidade.py` | 92% | 13 | 1 |
| `serializers/endereco.py` | 95% | 55 | 3 |
| `serializers/cidade.py` | 98% | 44 | 1 |
| `tests/serializers/test_cidade_serializer.py` | 100% | 64 | 0 |
| `tests/serializers/test_endereco_serializer.py` | 100% | 58 | 0 |
| `tests/serializers/test_estado_serializer.py` | 100% | 49 | 0 |
| `serializers/estado.py` | 100% | 31 | 0 |
| `tests/models/test_cidade.py` | 100% | 29 | 0 |
| `tests/models/test_endereco.py` | 100% | 27 | 0 |
| `tests/models/test_estado.py` | 100% | 26 | 0 |
| `models/endereco.py` | 100% | 14 | 0 |
| `models/cidade.py` | 100% | 13 | 0 |
| `models/estado.py` | 100% | 11 | 0 |
| `admin.py` | 100% | 6 | 0 |
| `migrations/0001_initial.py` | 100% | 6 | 0 |
| `models/__init__.py` | 100% | 5 | 0 |
| `serializers/__init__.py` | 100% | 5 | 0 |
| `apps.py` | 100% | 4 | 0 |
| `urls.py` | 100% | 4 | 0 |
| `views/__init__.py` | 100% | 3 | 0 |

### 3.6 `viagem` — 94%

| Arquivo | Cobertura | Statements | Miss |
|---------|:---------:|-----------:|-----:|
| `views/viagem.py` | **41%** | 39 | 23 |
| `permissions.py` | **45%** | 11 | 6 |
| `models/dia_roteiro.py` | 93% | 14 | 1 |
| `serializers/viagem_create.py` | 94% | 98 | 6 |
| `models/roteiro.py` | 95% | 19 | 1 |
| `tests/serializers/test_viagem_create_serializer.py` | 99% | 271 | 4 |
| `tests/serializers/test_viagem_detalhe_serializer.py` | 100% | 67 | 0 |
| `tests/models/test_viagem.py` | 100% | 61 | 0 |
| `serializers/viagem_detalhe.py` | 100% | 30 | 0 |
| `models/viagem.py` | 100% | 26 | 0 |
| `migrations/0001_initial.py` | 100% | 6 | 0 |
| `admin.py` | 100% | 5 | 0 |
| `apps.py` | 100% | 4 | 0 |
| `models/__init__.py` | 100% | 4 | 0 |
| `urls.py` | 100% | 4 | 0 |
| `serializers/__init__.py` | 100% | 3 | 0 |
| `views/__init__.py` | 100% | 2 | 0 |

### 3.7 `moderacao` — 95%

| Arquivo | Cobertura | Statements | Miss |
|---------|:---------:|-----------:|-----:|
| `models/proposta.py` | 92% | 26 | 2 |
| `migrations/0001_initial.py` | 100% | 7 | 0 |
| `apps.py` | 100% | 4 | 0 |
| `admin.py` | 100% | 3 | 0 |
| `models/__init__.py` | 100% | 2 | 0 |
| `tests.py` | 100% | 1 | 0 |

### 3.8 `core` — 98%

| Arquivo | Cobertura | Statements | Miss |
|---------|:---------:|-----------:|-----:|
| `urls.py` | 91% | 11 | 1 |
| `settings.py` | 100% | 30 | 0 |

---

## 4. Cobertura por Camada

| Camada | Cobertura | Statements | Miss | Arquivos abaixo de 80% |
|--------|:---------:|-----------:|-----:|------------------------|
| **Views** | **33%** | 455 | 306 | avaliacoes/views/avaliacao.py (18%), localizacao/views/cidade.py (40%), localizacao/views/estado.py (46%), servicos/views/categoria.py (60%), servicos/views/servico.py (13%), servicos/views/tag.py (50%), +3 arquivo(s) |
| **Permissions** | **58%** | 33 | 14 | servicos/permissions.py (50%), usuarios/permissions.py (69%), viagem/permissions.py (45%) |
| **Raiz** | **82%** | 11 | 2 | — |
| **Serializers** | **89%** | 745 | 83 | localizacao/serializers/imagem_cidade.py (56%), servicos/serializers/servico_lista.py (59%), usuarios/serializers/auth/login.py (55%), usuarios/serializers/parceiro.py (67%) |
| **Models** | **96%** | 345 | 15 | usuarios/models/usuario.py (76%) |
| **Urls** | **97%** | 32 | 1 | — |
| **Tests** | **98%** | 1.725 | 31 | — |
| **Admin** | **100%** | 29 | 0 | — |
| **Apps** | **100%** | 24 | 0 | — |
| **Migrations** | **100%** | 41 | 0 | — |
| **Outros** | **100%** | 31 | 0 | — |

---

## 5. Arquivos Críticos

Ranking dos arquivos com pior cobertura para priorizar:

| # | Arquivo | Cobertura | Statements | Miss | Prioridade |
|:-:|---------|:---------:|-----------:|-----:|:----------:|
| 1 | `servicos/views/servico.py` | **13%** | 170 | 148 | Crítica |
| 2 | `avaliacoes/views/avaliacao.py` | **18%** | 62 | 51 | Crítica |
| 3 | `localizacao/views/cidade.py` | **40%** | 25 | 15 | Alta |
| 4 | `viagem/views/viagem.py` | **41%** | 39 | 23 | Alta |
| 5 | `viagem/permissions.py` | **45%** | 11 | 6 | Alta |
| 6 | `localizacao/views/estado.py` | **46%** | 26 | 14 | Alta |
| 7 | `servicos/views/tag.py` | **50%** | 18 | 9 | Alta |
| 8 | `servicos/permissions.py` | **50%** | 6 | 3 | Alta |
| 9 | `usuarios/views/auth.py` | **53%** | 38 | 18 | Alta |
| 10 | `usuarios/views/registro.py` | **54%** | 48 | 22 | Alta |
| 11 | `usuarios/serializers/auth/login.py` | **55%** | 20 | 9 | Alta |
| 12 | `localizacao/serializers/imagem_cidade.py` | **56%** | 36 | 16 | Alta |
| 13 | `servicos/serializers/servico_lista.py` | **59%** | 29 | 12 | Alta |
| 14 | `servicos/views/categoria.py` | **60%** | 15 | 6 | Média |
| 15 | `usuarios/serializers/parceiro.py` | **67%** | 60 | 20 | Média |

---

## 6. Recomendações

### 6.1 Prioridade Crítica — Views de serviços e avaliações

`servicos/views/servico.py` possui **13%** de cobertura e sozinho responde por **148** statements descobertos. `avaliacoes/views/avaliacao.py` aparece em seguida, com **18%** e **51** statements descobertos.

**Ação sugerida:** criar testes de API para listagem, criação, atualização, remoção, filtros, permissões e fluxos de erro dessas views.

### 6.2 Prioridade Alta — Views de localização, viagem e usuários

Os arquivos `localizacao/views/cidade.py`, `localizacao/views/estado.py`, `viagem/views/viagem.py`, `usuarios/views/auth.py` e `usuarios/views/registro.py` estão abaixo de 60% de cobertura.

**Ação sugerida:** cobrir cenários autenticados e não autenticados, validações de permissão, payloads inválidos, recursos inexistentes e respostas esperadas para cada endpoint.

### 6.3 Prioridade Média — Serializers e permissões

Há lacunas relevantes em `usuarios/serializers/auth/login.py`, `localizacao/serializers/imagem_cidade.py`, `servicos/serializers/servico_lista.py` e nos arquivos de `permissions.py` de `servicos`, `usuarios` e `viagem`.

**Ação sugerida:** adicionar testes unitários para validações condicionais, regras de permissão e mensagens de erro.

### 6.4 Manutenção — Arquivos de teste parcialmente descobertos

Alguns arquivos dentro de `tests/` aparecem com statements descobertos. Isso normalmente indica branches ou helpers de teste não exercitados durante a própria suíte.

**Ação sugerida:** revisar se esses trechos são necessários; quando forem utilitários mortos ou duplicados, simplificar os testes.

---

## 7. Anexos

### 7.1 Arquivos com statements descobertos

| Arquivo | Cobertura | Statements | Miss |
|---------|:---------:|-----------:|-----:|
| `servicos/views/servico.py` | 13% | 170 | 148 |
| `avaliacoes/views/avaliacao.py` | 18% | 62 | 51 |
| `viagem/views/viagem.py` | 41% | 39 | 23 |
| `usuarios/views/registro.py` | 54% | 48 | 22 |
| `usuarios/serializers/parceiro.py` | 67% | 60 | 20 |
| `usuarios/views/auth.py` | 53% | 38 | 18 |
| `localizacao/serializers/imagem_cidade.py` | 56% | 36 | 16 |
| `localizacao/views/cidade.py` | 40% | 25 | 15 |
| `localizacao/views/estado.py` | 46% | 26 | 14 |
| `servicos/serializers/servico_lista.py` | 59% | 29 | 12 |
| `servicos/views/tag.py` | 50% | 18 | 9 |
| `usuarios/serializers/auth/login.py` | 55% | 20 | 9 |
| `usuarios/models/usuario.py` | 76% | 37 | 9 |
| `servicos/tests/serializers/test_servico_detalhe_serializer.py` | 91% | 82 | 7 |
| `viagem/permissions.py` | 45% | 11 | 6 |
| `servicos/views/categoria.py` | 60% | 15 | 6 |
| `avaliacoes/serializers/avaliacao.py` | 91% | 65 | 6 |
| `viagem/serializers/viagem_create.py` | 94% | 98 | 6 |
| `usuarios/permissions.py` | 69% | 16 | 5 |
| `usuarios/tests/serializers/teste_parceiro_serializer.py` | 89% | 45 | 5 |
| `usuarios/tests/models/test_rudiero.py` | 91% | 57 | 5 |
| `usuarios/tests/models/test_usuario.py` | 94% | 82 | 5 |
| `viagem/tests/serializers/test_viagem_create_serializer.py` | 99% | 271 | 4 |
| `servicos/permissions.py` | 50% | 6 | 3 |
| `localizacao/serializers/endereco.py` | 95% | 55 | 3 |
| `servicos/serializers/servico_detalhe.py` | 95% | 56 | 3 |
| `manage.py` | 82% | 11 | 2 |
| `moderacao/models/proposta.py` | 92% | 26 | 2 |
| `usuarios/serializers/usuario.py` | 95% | 44 | 2 |
| `usuarios/serializers/rudiero.py` | 96% | 49 | 2 |
| `usuarios/tests/serializers/test_rudiero_detalhe_serializer.py` | 97% | 77 | 2 |
| `usuarios/tests/serializers/test_usuario_detalhe_serializer.py` | 97% | 65 | 2 |
| `core/urls.py` | 91% | 11 | 1 |
| `localizacao/models/imagem_cidade.py` | 92% | 13 | 1 |
| `servicos/models/imagem_servico.py` | 92% | 13 | 1 |
| `servicos/serializers/categoria.py` | 93% | 15 | 1 |
| `viagem/models/dia_roteiro.py` | 93% | 14 | 1 |
| `servicos/serializers/servico_resumo.py` | 94% | 17 | 1 |
| `viagem/models/roteiro.py` | 95% | 19 | 1 |
| `localizacao/serializers/cidade.py` | 98% | 44 | 1 |
| `servicos/serializers/servico_create.py` | 98% | 51 | 1 |
| `servicos/tests/serializers/test_servico_create_serializer.py` | 99% | 86 | 1 |
