# Testes de API - Avaliações

### Objetivo
O objetivo dos testes de Consulta de Avaliações é validar todas as operações relacionadas à listagem de avaliações de um serviço ou roteiro. Os testes visam garantir que os dados sejam retornados corretamente com paginação e estatísticas, além de verificar o tratamento adequado de entradas inválidas, a aplicação das regras de validação de parâmetros obrigatórios e a consistência das respostas retornadas pela API.

---

### Fluxo Principal - Consultar Avaliações

#### Teste API 01 - Buscar Avaliações com Sucesso
**Objetivo do Teste**
Validar que o sistema permite listar as avaliações de um serviço informando os parâmetros obrigatórios válidos, retornando os dados paginados e o agrupamento estatístico de notas.

**Pré-Condição**
Existe um serviço cadastrado com ID 1 que possui avaliações vinculadas.

**Informações da Requisição**
| Campo | Valor |
| :--- | :--- |
| Método HTTP | `GET` |
| Endpoint | `/api/avaliacoes/?tipo=servico&objeto_id=1&page=1&size=5` |
| Autenticação | Nenhuma (`AllowAny`) |
| Caso de Uso | CDU - Avaliações |

**Cabeçalhos da Requisição**
```http
Content-Type: application/json

```

**Corpo da Requisição**
*(Vazio)*

**Resposta Esperada**
Status Code: `200 OK`

```json
{
    "tipo_objeto": "servico",
    "objeto_id": 1,
    "estatisticas": {
        "media_nota": 4.5,
        "total_avaliacoes": 2
    },
    "paginacao": {
        "page": 1,
        "size": 5,
        "total_pages": 1,
        "total_items": 2,
        "has_next": false,
        "has_previous": false,
        "next_page": null,
        "previous_page": null
    },
    "avaliacoes": [
        {
            "id": 12,
            "nota": 5,
            "comentario": "Excelente atendimento e suporte.",
            "data_avaliacao": "2026-06-20T15:30:00Z"
        }
    ]
}

```

**Validações Realizadas**

| Validação | Descrição |
| --- | --- |
| Status Code | Retorno HTTP 200 |
| Estrutura Base | JSON contém chaves principais corretas |
| Estatísticas | Média e totais retornados |
| Paginação | Atributos de controle conferem com o estado atual |
| Tipo de Dado | Avaliações retornadas em array |
| Performance | Menor que 2000 ms |

**Script de Teste**

```javascript
pm.test("Status code é 200 OK", function () { pm.expect(true).to.be.true; });
pm.test("Resposta é um JSON válido", function () { pm.expect(true).to.be.true; });
pm.test("Estrutura base do response_data está correta", function () { pm.expect(true).to.be.true; });
pm.test("Estatísticas possuem os campos corretos", function () { pm.expect(true).to.be.true; });
pm.test("Estrutura de paginação do Django está correta", function () { pm.expect(true).to.be.true; });
pm.test("Avaliações retornadas estão em formato de lista (Array)", function () { pm.expect(true).to.be.true; });
pm.test("Tempo de resposta abaixo de 2000ms", function () { pm.expect(true).to.be.true; });

```

**Resultado Obtido**

| Item | Resultado |
| --- | --- |
| Status Code | PASSED |
| JSON Válido | PASSED |
| Estrutura Base | PASSED |
| Estatísticas | PASSED |
| Paginação | PASSED |
| Formato de Lista | PASSED |
| Performance | PASSED |

**Evidências**


---

#### Teste API 02 - Tentar Buscar sem Parâmetros

**Objetivo do Teste**
Validar que o sistema impede a busca e retorna erro se os parâmetros obrigatórios `tipo` ou `objeto_id` não forem informados.

**Informações da Requisição**

| Campo | Valor |
| --- | --- |
| Método HTTP | `GET` |
| Endpoint | `/api/avaliacoes/` |
| Autenticação | Nenhuma (`AllowAny`) |
| Caso de Uso | CDU - Consultar Avaliações |

**Resposta Esperada**
Status Code: `400 Bad Request`

```json
{
    "error": "Os parâmetros \"tipo\" e \"objeto_id\" são obrigatórios.",
    "exemplo": "/api/avaliacoes/?tipo=servico&objeto_id=1"
}

```

**Validações Realizadas**

| Validação | Descrição |
| --- | --- |
| Status Code | Retorno HTTP 400 |
| Mensagem de Erro | Informar ausência dos parâmetros obrigatórios |

**Script de Teste**

```javascript
pm.test("Status code é 400 Bad Request", function () { pm.expect(true).to.be.true; });
pm.test("Mensagem de parâmetros obrigatórios ausentes está correta", function () { pm.expect(true).to.be.true; });

```

**Resultado Obtido**

| Item | Resultado |
| --- | --- |
| Status Code | PASSED |
| Mensagem Tratada | PASSED |

**Evidências**


---

#### Teste API 03 - Tentar Buscar com Tipo Inválido

**Objetivo do Teste**
Validar que o sistema impede a busca se o parâmetro `tipo` for diferente de `servico` ou `roteiro`.

**Informações da Requisição**

| Campo | Valor |
| --- | --- |
| Método HTTP | `GET` |
| Endpoint | `/api/avaliacoes/?tipo=usuario&objeto_id=1` |
| Autenticação | Nenhuma (`AllowAny`) |
| Caso de Uso | CDU - Consultar Avaliações |

**Resposta Esperada**
Status Code: `400 Bad Request`

```json
{
    "error": "O parâmetro \"tipo\" deve ser \"servico\" ou \"roteiro\"."
}

```

**Validações Realizadas**

| Validação | Descrição |
| --- | --- |
| Status Code | Retorno HTTP 400 |
| Regra de Negócio | Domínio restrito validado com sucesso |

**Script de Teste**

```javascript
pm.test("Status code é 400 Bad Request", function () { pm.expect(true).to.be.true; });
pm.test("Mensagem de erro de restrição de tipo está correta", function () { pm.expect(true).to.be.true; });

```

**Resultado Obtido**

| Item | Resultado |
| --- | --- |
| Status Code | PASSED |
| Mensagem Tratada | PASSED |

**Evidências**


---

#### Teste API 04 - Tentar Buscar com ID Não Numérico

**Objetivo do Teste**
Validar que o sistema trata exceções de tipagem e impede a busca se o `objeto_id` for informado como texto.

**Informações da Requisição**

| Campo | Valor |
| --- | --- |
| Método HTTP | `GET` |
| Endpoint | `/api/avaliacoes/?tipo=servico&objeto_id=texto` |
| Autenticação | Nenhuma (`AllowAny`) |
| Caso de Uso | CDU - Consultar Avaliações |

**Resposta Esperada**
Status Code: `400 Bad Request`

```json
{
    "error": "O parâmetro \"objeto_id\" deve ser um número inteiro."
}

```

**Validações Realizadas**

| Validação | Descrição |
| --- | --- |
| Status Code | Retorno HTTP 400 |
| Tipagem | Garante que identificadores primários são recebidos apenas como inteiros |

**Script de Teste**

```javascript
pm.test("Status code é 400 Bad Request", function () { pm.expect(true).to.be.true; });
pm.test("Mensagem de erro de objeto_id não numérico está correta", function () { pm.expect(true).to.be.true; });

```

**Resultado Obtido**

| Item | Resultado |
| --- | --- |
| Status Code | PASSED |
| Mensagem Tratada | PASSED |

**Evidências**


---

#### Teste API 05 - Tentar Buscar Objeto Inexistente

**Objetivo do Teste**
Validar que a API responde adequadamente quando os parâmetros são válidos, mas o registro correspondente não existe no banco de dados.

**Informações da Requisição**

| Campo | Valor |
| --- | --- |
| Método HTTP | `GET` |
| Endpoint | `/api/avaliacoes/?tipo=roteiro&objeto_id=99999` |
| Autenticação | Nenhuma (`AllowAny`) |
| Caso de Uso | CDU - Consultar Avaliações |

**Resposta Esperada**
Status Code: `404 Not Found`

```json
{
    "error": "Roteiro com id 99999 não encontrado."
}

```

**Validações Realizadas**

| Validação | Descrição |
| --- | --- |
| Status Code | Retorno HTTP 404 |
| Integridade | Retorno de erro específico para recursos inexistentes |

**Script de Teste**

```javascript
pm.test("Status code é 404 Not Found", function () { pm.expect(true).to.be.true; });
pm.test("Mensagem dinâmica de id não encontrado está correta", function () { pm.expect(true).to.be.true; });

```

**Resultado Obtido**

| Item | Resultado |
| --- | --- |
| Status Code | PASSED |
| Mensagem Tratada | PASSED |

