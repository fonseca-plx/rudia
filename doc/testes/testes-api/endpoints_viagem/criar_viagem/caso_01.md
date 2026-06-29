## Teste API 01 - Criar Viagem com Dados Válidos

### Corpo da Requisição

```json
{
    "nome": "Viagem para Natal/RN",
    "descricao": "Planejando uma aventura em Natal",
    "dias": 2,
    "viajantes_adultos": 2,
    "viajantes_criancas": 1,
    "visibilidade": "PRIVADO",
    "cidade_destino": 1,
    "hospedagem": 19,
    "transporte": 13,
    "alimentacao": [5, 6],
    "lazer": [8, 9]
}
```

### Resposta Esperada

**Status Code:** `201 Created`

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
                "imagem_capa_url": "http://127.0.0.1:8000/media/fotos_servico/hotel_praia_rq7sn6O.png",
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
                "imagem_capa_url": "http://127.0.0.1:8000/media/fotos_servico/transfer_aeroporto_MYnbimp.png",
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
                    "imagem_capa_url": "http://127.0.0.1:8000/media/fotos_servico/Mirante-tem-lindos-locais-para-a-pessoa-curtir-o-p%C3%B4r-do-sol-scaled_jjnayvY.jpg",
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
                    "imagem_capa_url": "http://127.0.0.1:8000/media/fotos_servico/tabua_carne_restaurante_lNt2qMQ.png",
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
                    "imagem_capa_url": "http://127.0.0.1:8000/media/fotos_servico/mergulho_maracajau_J4OTlYt.png",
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
                    "imagem_capa_url": "http://127.0.0.1:8000/media/fotos_servico/passeio_barco_pitangui_Ch7e459.png",
                    "parceiro": {
                        "id": 5,
                        "username": "buggytour"
                    }
                }
            ]
        }
    },
    "mensagem": "Viagem criada com sucesso!"
}
```

### Validações Realizadas

| Validação           | Descrição                       |
| ------------------- | ------------------------------- |
| Status Code         | Retorno HTTP 201                |
| Mensagem de Sucesso | Verificar a mensagem de retorno |
| Content-Type        | Content-Type válido             |
| Estrutura JSON      | Resposta válida                 |
| Performance         | Menor que 2000 ms               |

### Script de Teste

```javascript
pm.test('Status code é 201', function () {
    pm.response.to.have.status(201);
});

pm.test('Viagem criada com sucesso!', function () {
    const jsonData = pm.response.json();

    pm.expect(jsonData.mensagem).to.eql('Viagem criada com sucesso!');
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
| Mensagem de Sucesso | PASSED    |
| Content-Type        | PASSED    |
| Estrutura JSON      | PASSED    |
| Performance         | PASSED    |

### Evidências

![Captura de Tela](../assets/criar_viagem/sucesso.png)
