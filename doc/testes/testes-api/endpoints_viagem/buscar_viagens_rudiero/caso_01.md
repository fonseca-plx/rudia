## Teste API 01 - Buscar Viagens do Rudiero Válido

### Parâmetros da URL

#### `/api/usuarios/rudieros/10/viagens`

### Resposta Esperada

**Status Code:** `200 OK`

```json
[
    {
        "id": 12,
        "nome": "ABCD",
        "dias": 1,
        "orcamento_total": "980.00",
        "total_viajantes": 2,
        "visibilidade": "PRIVADO",
        "cidade_destino": {
            "id": 1,
            "nome": "Natal",
            "estado_sigla": "RN"
        }
    },
    {
        "id": 11,
        "nome": "ABCD",
        "dias": 1,
        "orcamento_total": "980.00",
        "total_viajantes": 2,
        "visibilidade": "PRIVADO",
        "cidade_destino": {
            "id": 1,
            "nome": "Natal",
            "estado_sigla": "RN"
        }
    },
    {
        "id": 10,
        "nome": "ABCD",
        "dias": 1,
        "orcamento_total": "980.00",
        "total_viajantes": 2,
        "visibilidade": "PRIVADO",
        "cidade_destino": {
            "id": 1,
            "nome": "Natal",
            "estado_sigla": "RN"
        }
    },
    {
        "id": 15,
        "nome": "Viagem para Natal/RN",
        "dias": 1,
        "orcamento_total": "980.00",
        "total_viajantes": 2,
        "visibilidade": "PRIVADO",
        "cidade_destino": {
            "id": 1,
            "nome": "Natal",
            "estado_sigla": "RN"
        }
    },
    {
        "id": 14,
        "nome": "Viagem para Natal/RN",
        "dias": 1,
        "orcamento_total": "980.00",
        "total_viajantes": 2,
        "visibilidade": "PRIVADO",
        "cidade_destino": {
            "id": 1,
            "nome": "Natal",
            "estado_sigla": "RN"
        }
    },
    {
        "id": 13,
        "nome": "Viagem para Natal/RN",
        "dias": 1,
        "orcamento_total": "980.00",
        "total_viajantes": 2,
        "visibilidade": "PRIVADO",
        "cidade_destino": {
            "id": 1,
            "nome": "Natal",
            "estado_sigla": "RN"
        }
    },
    {
        "id": 9,
        "nome": "Viagem para Natal/RN",
        "dias": 1,
        "orcamento_total": "980.00",
        "total_viajantes": 1,
        "visibilidade": "PRIVADO",
        "cidade_destino": {
            "id": 1,
            "nome": "Natal",
            "estado_sigla": "RN"
        }
    },
    {
        "id": 8,
        "nome": "Viagem para Natal/RN",
        "dias": 1,
        "orcamento_total": "980.00",
        "total_viajantes": 2,
        "visibilidade": "PRIVADO",
        "cidade_destino": {
            "id": 1,
            "nome": "Natal",
            "estado_sigla": "RN"
        }
    },
    {
        "id": 7,
        "nome": "Viagem para Natal/RN",
        "dias": 1,
        "orcamento_total": "980.00",
        "total_viajantes": 2,
        "visibilidade": "PRIVADO",
        "cidade_destino": {
            "id": 1,
            "nome": "Natal",
            "estado_sigla": "RN"
        }
    },
    {
        "id": 6,
        "nome": "Viagem para Natal/RN",
        "dias": 1,
        "orcamento_total": "980.00",
        "total_viajantes": 2,
        "visibilidade": "PRIVADO",
        "cidade_destino": {
            "id": 1,
            "nome": "Natal",
            "estado_sigla": "RN"
        }
    },
    {
        "id": 5,
        "nome": "Viagem para Natal/RN",
        "dias": 1,
        "orcamento_total": "980.00",
        "total_viajantes": 2,
        "visibilidade": "PRIVADO",
        "cidade_destino": {
            "id": 1,
            "nome": "Natal",
            "estado_sigla": "RN"
        }
    },
    {
        "id": 4,
        "nome": "Viagem para Natal/RN",
        "dias": 2,
        "orcamento_total": "1960.00",
        "total_viajantes": 3,
        "visibilidade": "PRIVADO",
        "cidade_destino": {
            "id": 1,
            "nome": "Natal",
            "estado_sigla": "RN"
        }
    },
    {
        "id": 3,
        "nome": "Viagem para Natal/RN",
        "dias": 2,
        "orcamento_total": "1960.00",
        "total_viajantes": 3,
        "visibilidade": "PRIVADO",
        "cidade_destino": {
            "id": 1,
            "nome": "Natal",
            "estado_sigla": "RN"
        }
    },
    {
        "id": 2,
        "nome": "Viagem para Natal/RN",
        "dias": 2,
        "orcamento_total": "1960.00",
        "total_viajantes": 3,
        "visibilidade": "PRIVADO",
        "cidade_destino": {
            "id": 1,
            "nome": "Natal",
            "estado_sigla": "RN"
        }
    },
    {
        "id": 1,
        "nome": "Viagem para Natal/RN",
        "dias": 2,
        "orcamento_total": "1960.00",
        "total_viajantes": 3,
        "visibilidade": "PRIVADO",
        "cidade_destino": {
            "id": 1,
            "nome": "Natal",
            "estado_sigla": "RN"
        }
    }
]
```

### Validações Realizadas

| Validação      | Descrição                |
| -------------- | ------------------------ |
| Status Code    | Retorno HTTP 200         |
| Lista Viagens  | Verificar se é uma lista |
| Content-Type   | Content-Type válido      |
| Estrutura JSON | Resposta válida          |
| Performance    | Menor que 2000 ms        |

### Script de Teste

```javascript
pm.test('Status code é 200', function () {
    pm.response.to.have.status(200);
});

pm.test('Resposta é uma lista', function () {
    const jsonData = pm.response.json();

    pm.expect(Array.isArray(jsonData)).to.be.true;
});

pm.test('Content-Type válido', function () {
    pm.response.to.have.header('Content-Type', 'application/json');
});

pm.test('Resposta é JSON válido', function () {
    pm.response.to.have.jsonBody();
});

pm.test('Tempo de resposta aceitável', function () {
    pm.expect(pm.response.responseTime).to.be.below(2000);
});
```

### Resultado Obtido

| Item           | Resultado |
| -------------- | --------- |
| Status Code    | PASSED    |
| Lista Viagens  | PASSED    |
| Content-Type   | PASSED    |
| Estrutura JSON | PASSED    |
| Performance    | PASSED    |

### Evidências

![Captura de Tela](../assets/buscar_viagens_rudiero/buscar_viagens_rudiero_valido.png)
