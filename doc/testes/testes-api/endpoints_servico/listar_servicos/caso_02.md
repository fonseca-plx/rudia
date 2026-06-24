## Teste API 02 - Listar Servicos com Paginacao

### Parametros da URL

#### `/api/servicos/?page=2&size=5`

### Resposta Esperada

**Status Code:** `200 OK`

```json
{
    "paginacao": {
        "page": 2,
        "size": 5,
        "total_pages": 3,
        "total_items": 15,
        "has_next": true,
        "has_previous": true,
        "next_page": 3,
        "previous_page": 1
    },
    "servicos": []
}
```

### Validacoes Realizadas

| Validacao      | Descricao                         |
| -------------- | --------------------------------- |
| Status Code    | Retorno HTTP 200                  |
| Paginacao      | Respeita os parametros page/size  |
| Content-Type   | Content-Type valido               |
| Estrutura JSON | Resposta valida                   |
| Performance    | Menor que 2000 ms                 |

### Script de Teste

```javascript
pm.test('Status code e 200', function () {
    pm.response.to.have.status(200);
});

pm.test('Retorna pagina solicitada', function () {
    const jsonData = pm.response.json();
    pm.expect(jsonData.paginacao.page).to.eql(2);
    pm.expect(jsonData.paginacao.size).to.eql(5);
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
| Paginacao      | PENDENTE  |
| Content-Type   | PENDENTE  |
| Estrutura JSON | PENDENTE  |
| Performance    | PENDENTE  |

### Evidencias

> Adicionar captura em `../assets/listar_servicos/listar_servicos_paginacao.png`.
