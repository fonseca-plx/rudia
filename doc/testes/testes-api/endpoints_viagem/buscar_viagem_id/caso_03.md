## Teste API 03 - Buscar Viagem com ID Inexistente

### Parâmetros da URL

#### `/api/viagens/99/`

### Resposta Esperada

**Status Code:** `404 Not Found`

```json
{
    "error": "Viagem não encontrada"
}
```

### Validações Realizadas

| Validação           | Descrição                                      |
| ------------------- | ---------------------------------------------- |
| Status Code         | Retorno HTTP 404                               |
| Content-Type        | Content-Type válido                            |
| Estrutura JSON      | Resposta válida                                |
| Performance         | Menor que 2000 ms                              |

### Script de Teste

```javascript
pm.test('Status code é 404', function () {
    pm.response.to.have.status(404);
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
| Content-Type        | PASSED    |
| Estrutura JSON      | PASSED    |
| Performance         | PASSED    |

### Evidências

![Captura de Tela](../assets/buscar_viagem_id/buscar_viagem_id_inexistente.png)
