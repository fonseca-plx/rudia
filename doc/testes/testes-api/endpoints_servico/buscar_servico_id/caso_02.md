## Teste API 02 - Buscar Servico sem Informar ID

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
    "servicos": []
}
```

### Validacoes Realizadas

| Validacao      | Descricao                                      |
| -------------- | ---------------------------------------------- |
| Status Code    | Retorno HTTP 200                               |
| Rota           | Sem ID, a API executa a listagem de servicos   |
| Content-Type   | Content-Type valido                            |
| Estrutura JSON | Resposta valida                                |
| Performance    | Menor que 2000 ms                              |

### Script de Teste

```javascript
pm.test('Status code e 200', function () {
    pm.response.to.have.status(200);
});

pm.test('Sem ID retorna listagem de servicos', function () {
    const jsonData = pm.response.json();
    pm.expect(jsonData.paginacao).to.exist;
    pm.expect(jsonData.servicos).to.be.an('array');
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

| Item           | Resultado |
| -------------- | --------- |
| Status Code    | PENDENTE  |
| Rota           | PENDENTE  |
| Content-Type   | PENDENTE  |
| Estrutura JSON | PENDENTE  |
| Performance    | PENDENTE  |

### Evidencias

> Adicionar captura em `../assets/buscar_servico_id/buscar_servico_sem_id.png`.
