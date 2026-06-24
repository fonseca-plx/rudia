## Teste API 01 - Listar Servicos com Sucesso

### Parametros da URL

#### `/api/servicos/`

### Resposta Esperada

**Status Code:** `200 OK`

```json
{
    "paginacao": {
        "page": 1,
        "size": 10,
        "total_pages": 1,
        "total_items": 1,
        "has_next": false,
        "has_previous": false,
        "next_page": null,
        "previous_page": null
    },
    "servicos": [
        {
            "id": 1,
            "nome": "Passeio de Buggy pelas Dunas",
            "descricao": "Passeio guiado pelas principais dunas da regiao com paradas para fotos.",
            "imagem_capa_url": "http://127.0.0.1:8000/media/fotos_servico/imagem.png",
            "avaliacao_geral": 4.8,
            "preco_medio": 250.0,
            "categoria_nome": "Lazer",
            "cidade_nome": "Natal",
            "cidade_estado": "RN"
        }
    ]
}
```

### Validacoes Realizadas

| Validacao           | Descricao                                      |
| ------------------- | ---------------------------------------------- |
| Status Code         | Retorno HTTP 200                               |
| Paginacao           | Verificar metadados de paginacao               |
| Campos Obrigatorios | Verificar campos obrigatorios dos servicos     |
| Content-Type        | Content-Type valido                            |
| Estrutura JSON      | Resposta valida                                |
| Performance         | Menor que 2000 ms                              |

### Script de Teste

```javascript
pm.test('Status code e 200', function () {
    pm.response.to.have.status(200);
});

pm.test('Resposta possui paginacao e lista de servicos', function () {
    const jsonData = pm.response.json();

    pm.expect(jsonData.paginacao).to.exist;
    pm.expect(jsonData.servicos).to.be.an('array');
});

pm.test('Servico possui campos obrigatorios', function () {
    const jsonData = pm.response.json();

    if (jsonData.servicos.length > 0) {
        const servico = jsonData.servicos[0];

        pm.expect(servico.id).to.exist;
        pm.expect(servico.nome).to.exist;
        pm.expect(servico.descricao).to.exist;
        pm.expect(servico.imagem_capa_url).to.exist;
        pm.expect(servico.avaliacao_geral).to.exist;
        pm.expect(servico.preco_medio).to.exist;
        pm.expect(servico.categoria_nome).to.exist;
        pm.expect(servico.cidade_nome).to.exist;
        pm.expect(servico.cidade_estado).to.exist;
    }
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
| Paginacao           | PENDENTE  |
| Campos Obrigatorios | PENDENTE  |
| Content-Type        | PENDENTE  |
| Estrutura JSON      | PENDENTE  |
| Performance         | PENDENTE  |

### Evidencias

> Adicionar captura em `../assets/listar_servicos/listar_servicos_sucesso.png`.
