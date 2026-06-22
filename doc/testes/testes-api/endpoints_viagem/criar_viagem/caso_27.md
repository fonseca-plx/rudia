## Teste API 27 - Criar Viagem com Descrição com Menos que 10 Caracteres

### Corpo da Requisição

```json
{
    "nome": "Viagem para Natal/RN",
    "descricao": "ABCDEFGHI",
    "dias": 1,
    "viajantes_adultos": 1,
    "viajantes_criancas": 1,
    "visibilidade": "PRIVADO",
    "cidade_destino": 1,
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
    "descricao": [
        "Certifique-se de que este campo tenha pelo menos 10 caracteres."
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

pm.test('Retorna erro de descrição deve ter pelo menos 10 caracteres.', function () {
    const jsonData = pm.response.json();

    pm.expect(jsonData.descricao[0]).to.eql('Certifique-se de que este campo tenha pelo menos 10 caracteres.');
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
| Status Code      | FAILED    |
| Mensagem de Erro | FAILED    |
| Content-Type     | PASSED    |
| Estrutura JSON   | PASSED    |
| Performance      | PASSED    |

### Evidências

![Captura de Tela](../assets/criar_viagem/descricao_menos_10.png)
