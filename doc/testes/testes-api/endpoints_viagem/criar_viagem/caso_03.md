## Teste API 03 - Criar Viagem com Destino inválido

### Corpo da Requisição

```json
{
    "nome": "Viagem para Natal/RN",
    "descricao": "Planejando uma aventura em Natal",
    "dias": 2,
    "viajantes_adultos": 2,
    "viajantes_criancas": 1,
    "visibilidade": "PRIVADO",
    "cidade_destino": "###",
    "hospedagem": 19,
    "transporte": 13,
    "alimentacao": [5, 6],
    "lazer": [8, 9]
}
```

### Resposta Esperada

**Status Code:** `400 Bad Request`

```json
{
    "cidade_destino": [
        "Tipo incorreto. Esperava valor pk, recebeu str."
    ]
}
```

### Validações Realizadas

| Validação        | Descrição                       |
| ---------------- | ------------------------------- |
| Status Code      | Retorno HTTP 400                |
| Mensagem de Erro | Verificar a mensagem de retorno |
| Content-Type     | Content-Type válido             |
| Estrutura JSON   | Resposta válida                 |
| Performance      | Menor que 2000 ms               |

### Script de Teste

```javascript
pm.test('Status code é 400', function () {
    pm.response.to.have.status(400);
});

pm.test('Retorna erro de cidade destino inválido', function () {
    const jsonData = pm.response.json();

    pm.expect(jsonData.cidade_destino[0]).to.eql('Tipo incorreto. Esperava valor pk, recebeu str.');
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

| Item             | Resultado |
| ---------------- | --------- |
| Status Code      | PASSED    |
| Mensagem de Erro | PASSED    |
| Content-Type     | PASSED    |
| Estrutura JSON   | PASSED    |
| Performance      | PASSED    |

### Evidências

![Captura de Tela](../assets/criar_viagem/destino_invalido.png)
