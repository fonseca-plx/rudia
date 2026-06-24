## Teste API 04 - Buscar Servico Inativo

### Parametros da URL

#### `/api/servicos/2/`

### Resposta Esperada

**Status Code:** `404 Not Found`

```json
{
    "error": "Este serviço não está disponível no momento."
}
```

### Validacoes Realizadas

| Validacao      | Descricao                               |
| -------------- | --------------------------------------- |
| Status Code    | Retorno HTTP 404                        |
| Disponibilidade | Bloqueia visualizacao de servico inativo |
| Content-Type   | Content-Type valido                     |
| Estrutura JSON | Resposta valida                         |
| Performance    | Menor que 2000 ms                       |

### Script de Teste

```javascript
pm.test('Status code e 404', function () {
    pm.response.to.have.status(404);
});

pm.test('Retorna mensagem de servico indisponivel', function () {
    const jsonData = pm.response.json();
    pm.expect(jsonData.error).to.exist;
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

| Item            | Resultado |
| --------------- | --------- |
| Status Code     | PENDENTE  |
| Disponibilidade | PENDENTE  |
| Content-Type    | PENDENTE  |
| Estrutura JSON  | PENDENTE  |
| Performance     | PENDENTE  |

### Evidencias

> Adicionar captura em `../assets/buscar_servico_id/buscar_servico_inativo.png`.
