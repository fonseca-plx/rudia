## Teste API 16 - Criar Viagem com Serviço de Alimentação Inválido

### Corpo da Requisição

```json
{
    "nome": "Viagem para Natal/RN",
    "descricao": "Planejando uma aventura em Natal",
    "dias": 1,
    "viajantes_adultos": 1,
    "viajantes_criancas": 1,
    "visibilidade": "PRIVADO",
    "cidade_destino": 1,
    "hospedagem": 19,
    "transporte": 13,
    "alimentacao": ["A", "B"],
    "lazer": [8, 9]
}
```

### Resposta Esperada

**Status Code:** `400 Bad Request`

```json
{
    "alimentacao": [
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

pm.test('Retorna erro de serviço de alimentação inválido', function () {
    const jsonData = pm.response.json();

    pm.expect(jsonData.alimentacao[0]).to.eql('Tipo incorreto. Esperava valor pk, recebeu str.');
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

![Captura de Tela](../assets/criar_viagem/alimentacao_invalido.png)
