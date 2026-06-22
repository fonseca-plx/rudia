## Teste API 01 - Buscar Viagem com ID Válido

### Parâmetros da URL

#### `/api/viagens/1/`

### Resposta Esperada

**Status Code:** `200 OK`

```json
{
    "viagem": {
        "id": 1,
        "nome": "Viagem para Natal/RN",
        "descricao": "Planejando uma aventura em Natal",
        "dias": 2,
        "orcamento_total": "1960.00",
        "viajantes_adultos": 2,
        "viajantes_criancas": 1,
        "total_viajantes": 3,
        "visibilidade": "PRIVADO",
        "data_criacao": "2026-06-21T17:36:41.706004-03:00",
        "rudiero": {
            "id": 10,
            "username": "hYKZzHAC2UnXafNB0-kuh_rjOfrM3-oYScTkxoH@H@tIE6Mcb08Lh_7rj",
            "nome": "Jotinha S",
            "email": "user@example.com"
        },
        "cidade_destino": {
            "id": 1,
            "nome": "Natal",
            "estado_sigla": "RN"
        },
        "servicos": {
            "hospedagem": {
                "id": 19,
                "nome": "Hotel Praia Dourada",
                "categoria": "Hospedagem",
                "preco_medio": 375.0,
                "imagem_capa_url": null,
                "parceiro": {
                    "id": 3,
                    "username": "hotel_praia"
                }
            },
            "transporte": {
                "id": 13,
                "nome": "Transfer Aeroporto Hotel",
                "categoria": "Transporte",
                "preco_medio": 65.0,
                "imagem_capa_url": null,
                "parceiro": {
                    "id": 5,
                    "username": "buggytour"
                }
            },
            "alimentacao": [
                {
                    "id": 5,
                    "nome": "Mirante Sunset Restaurante",
                    "categoria": "Alimentação",
                    "preco_medio": 125.0,
                    "imagem_capa_url": null,
                    "parceiro": {
                        "id": 4,
                        "username": "camaroes_rest"
                    }
                },
                {
                    "id": 6,
                    "nome": "Tábua de Carne Premium",
                    "categoria": "Alimentação",
                    "preco_medio": 90.0,
                    "imagem_capa_url": null,
                    "parceiro": {
                        "id": 4,
                        "username": "camaroes_rest"
                    }
                }
            ],
            "lazer": [
                {
                    "id": 8,
                    "nome": "Mergulho em Maracajaú",
                    "categoria": "Lazer",
                    "preco_medio": 225.0,
                    "imagem_capa_url": null,
                    "parceiro": {
                        "id": 5,
                        "username": "buggytour"
                    }
                },
                {
                    "id": 9,
                    "nome": "Passeio de Catamarã ao Pôr do Sol",
                    "categoria": "Lazer",
                    "preco_medio": 100.0,
                    "imagem_capa_url": null,
                    "parceiro": {
                        "id": 5,
                        "username": "buggytour"
                    }
                }
            ]
        }
    }
}
```

### Validações Realizadas

| Validação           | Descrição                                      |
| ------------------- | ---------------------------------------------- |
| Status Code         | Retorno HTTP 200                               |
| Campos Obrigatórios | Verificar a existência dos campos obrigatórios |
| Content-Type        | Content-Type válido                            |
| Estrutura JSON      | Resposta válida                                |
| Performance         | Menor que 2000 ms                              |

### Script de Teste

```javascript
pm.test('Status code é 200', function () {
    pm.response.to.have.status(200);
});

pm.test('Resposta possui todos os campos obrigatórios', function () {
    const jsonData = pm.response.json();
    const viagem = jsonData.viagem;

    pm.expect(viagem.id).to.exist;
    pm.expect(viagem.nome).to.exist;
    pm.expect(viagem.descricao).to.exist;
    pm.expect(viagem.dias).to.exist;
    pm.expect(viagem.orcamento_total).to.exist;
    pm.expect(viagem.viajantes_adultos).to.exist;
    pm.expect(viagem.viajantes_criancas).to.exist;
    pm.expect(viagem.total_viajantes).to.exist;
    pm.expect(viagem.visibilidade).to.exist;
    pm.expect(viagem.data_criacao).to.exist;
    pm.expect(viagem.rudiero).to.exist;
    pm.expect(viagem.cidade_destino).to.exist;
    pm.expect(viagem.servicos).to.exist;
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

| Item                | Resultado |
| ------------------- | --------- |
| Status Code         | PASSED    |
| Campos Obrigatórios | PASSED    |
| Content-Type        | PASSED    |
| Estrutura JSON      | PASSED    |
| Performance         | PASSED    |

### Evidências

![Captura de Tela](../assets/buscar_viagem_id/buscar_viagem_id_valido.png)
