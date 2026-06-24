## Teste API 01 - Buscar Servico com ID Valido

### Parametros da URL

#### `/api/servicos/1/`

### Resposta Esperada

**Status Code:** `200 OK`

```json
{
    "id": 1,
    "nome": "Passeio de Buggy pelas Dunas",
    "descricao": "Passeio guiado pelas principais dunas da regiao com paradas para fotos.",
    "capacidade_maxima": 4,
    "preco_minimo": "180.00",
    "preco_maximo": "320.00",
    "preco_medio": 250.0,
    "imagem_capa_url": "http://127.0.0.1:8000/media/fotos_servico/imagem.png",
    "ativo": true,
    "data_admissao": "2026-06-21T17:36:41.706004-03:00",
    "categoria": {
        "id": 3,
        "nome": "Lazer"
    },
    "cidade": {
        "id": 1,
        "nome": "Natal",
        "estado_sigla": "RN"
    },
    "parceiro": {
        "id": 1,
        "username": "buggytour",
        "nome_fantasia": "Buggy Tour",
        "foto_perfil": null
    },
    "endereco": {
        "id": 1,
        "cep": "59000000",
        "logradouro": "Avenida Praia De Ponta Negra",
        "numero": "1200",
        "complemento": "Quiosque 03",
        "endereco_completo": "Avenida Praia De Ponta Negra, 1200 - Quiosque 03 - CEP: 59000-000"
    },
    "tags": [
        {
            "id": 7,
            "nome": "Aventura"
        }
    ],
    "horarios_funcionamento": [
        {
            "id": 1,
            "dia_semana": "SEG",
            "dia_semana_display": "Segunda-feira",
            "hora_abertura": "08:00:00",
            "hora_fechamento": "17:00:00"
        }
    ],
    "avaliacoes_resumo": {
        "media_geral": 4.8,
        "total": 5,
        "distribuicao": {
            "cinco_estrelas": 4,
            "quatro_estrelas": 1,
            "tres_estrelas": 0,
            "dois_estrelas": 0,
            "uma_estrela": 0
        }
    },
    "ultimas_avaliacoes": [],
    "links": {
        "avaliacoes": "http://127.0.0.1:8000/api/servicos/1/avaliacoes/",
        "categoria": "http://127.0.0.1:8000/api/servicos/categoria/3/"
    }
}
```

### Validacoes Realizadas

| Validacao           | Descricao                                      |
| ------------------- | ---------------------------------------------- |
| Status Code         | Retorno HTTP 200                               |
| Campos Obrigatorios | Verificar a existencia dos campos obrigatorios |
| Content-Type        | Content-Type valido                            |
| Estrutura JSON      | Resposta valida                                |
| Performance         | Menor que 2000 ms                              |

### Script de Teste

```javascript
pm.test('Status code e 200', function () {
    pm.response.to.have.status(200);
});

pm.test('Resposta possui todos os campos obrigatorios', function () {
    const servico = pm.response.json();

    pm.expect(servico.id).to.exist;
    pm.expect(servico.nome).to.exist;
    pm.expect(servico.descricao).to.exist;
    pm.expect(servico.capacidade_maxima).to.exist;
    pm.expect(servico.preco_minimo).to.exist;
    pm.expect(servico.preco_maximo).to.exist;
    pm.expect(servico.preco_medio).to.exist;
    pm.expect(servico.ativo).to.exist;
    pm.expect(servico.categoria).to.exist;
    pm.expect(servico.cidade).to.exist;
    pm.expect(servico.parceiro).to.exist;
    pm.expect(servico.endereco).to.exist;
    pm.expect(servico.tags).to.exist;
    pm.expect(servico.horarios_funcionamento).to.exist;
    pm.expect(servico.avaliacoes_resumo).to.exist;
    pm.expect(servico.links).to.exist;
});

pm.test('Content-Type valido', function () {
    pm.response.to.have.header('Content-Type', 'application/json');
});

pm.test('Resposta e JSON valido', function () {
    pm.response.to.have.jsonBody();
});

pm.test('Tempo de resposta aceitavel', function () {
    pm.expect(pm.response.responseTime).to.be.below(2000);
});
```

### Resultado Obtido

| Item                | Resultado |
| ------------------- | --------- |
| Status Code         | PENDENTE  |
| Campos Obrigatorios | PENDENTE  |
| Content-Type        | PENDENTE  |
| Estrutura JSON      | PENDENTE  |
| Performance         | PENDENTE  |

### Evidencias

> Adicionar captura em `../assets/buscar_servico_id/buscar_servico_id_valido.png`.
