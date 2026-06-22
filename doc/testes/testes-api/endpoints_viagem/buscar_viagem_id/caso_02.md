## Teste API 02 - Buscar Viagem sem Informar ID

### Parâmetros da URL

#### `/api/viagens/`

### Resposta Esperada

**Status Code:** `405 Method Not Allowed`

```json
{
    "detail": "Método \"GET\" não é permitido."
}
```

### Validações Realizadas

| Validação           | Descrição                                      |
| ------------------- | ---------------------------------------------- |
| Status Code         | Retorno HTTP 405                               |
| Content-Type        | Content-Type válido                            |
| Estrutura JSON      | Resposta válida                                |
| Performance         | Menor que 2000 ms                              |

### Script de Teste

```javascript
pm.test('Status code é 405', function () {
    pm.response.to.have.status(405);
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

![Captura de Tela](../assets/buscar_viagem_id/buscar_viagem_sem_id.png)
