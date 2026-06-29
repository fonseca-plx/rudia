## Teste API 25 - Criar Viagem com Nome com Mais que 150 Caracteres

### Corpo da Requisição

```json
{
    "nome": "Viagem completa pelo interior do Rio Grande do Norte explorando cultura local, gastronomia típica e pontos turísticos históricos da região com roteiro adicional",
    "descricao": "Planejando uma aventura em Natal",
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
    "nome": [
        "Certifique-se de que este campo não tenha mais de 150 caracteres."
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

pm.test('Retorna erro de nome deve ter no máximo 150 caracteres.', function () {
    const jsonData = pm.response.json();

    pm.expect(jsonData.nome[0]).to.eql('Certifique-se de que este campo não tenha mais de 150 caracteres.');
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

![Captura de Tela](../assets/criar_viagem/nome_mais_150.png)
