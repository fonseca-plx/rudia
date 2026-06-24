## Teste API 04 - Listar Servicos com Size Acima do Limite

### Parametros da URL

#### `/api/servicos/?page=1&size=101`

### Resposta Esperada

**Status Code:** `200 OK`

```json
{
    "paginacao": {
        "page": 1,
        "size": 100,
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

| Validacao      | Descricao                           |
| -------------- | ----------------------------------- |
| Status Code    | Retorno HTTP 200                    |
| Limite         | Limita `size` ao maximo de 100      |
| Content-Type   | Content-Type valido                 |
| Estrutura JSON | Resposta valida                     |
| Performance    | Menor que 2000 ms                   |

### Script de Teste

```javascript
pm.test('Status code e 200', function () {
    pm.response.to.have.status(200);
});

pm.test('Size acima do limite e ajustado para 100', function () {
    const jsonData = pm.response.json();
    pm.expect(jsonData.paginacao.page).to.eql(1);
    pm.expect(jsonData.paginacao.size).to.eql(100);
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
| Limite         | PENDENTE  |
| Content-Type   | PENDENTE  |
| Estrutura JSON | PENDENTE  |
| Performance    | PENDENTE  |

### Evidencias

> Adicionar captura em `../assets/listar_servicos/listar_servicos_size_limite.png`.
