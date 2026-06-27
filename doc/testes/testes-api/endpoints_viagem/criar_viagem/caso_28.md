## Teste API 28 - Criar Viagem com Descrição com Mais que 500 Caracteres

### Corpo da Requisição

```json
{
    "nome": "Viagem para Natal/RN",
    "descricao": "Viagem cuidadosamente planejada com roteiro detalhado incluindo hospedagem confortável, opções variadas de lazer, alimentação regional e transporte organizado para todos os dias da estadia, garantindo uma experiência completa e tranquila para todos os participantes envolvidos no planejamento da viagem. O roteiro contempla visitas aos principais pontos turísticos da região, experiências gastronômicas típicas, atividades culturais, momentos de descanso e deslocamentos previamente organizados. Além disso, inclui sugestões de passeios alternativos, horários recomendados para cada atividade, informações complementares sobre os locais visitados, dicas de segurança, orientações para os viajantes, contatos úteis, recomendações de restaurantes, opções de entretenimento noturno, locais para compras, pontos de apoio ao turista e observações gerais destinadas a proporcionar uma experiência ainda mais completa, personalizada e satisfatória durante toda a viagem.",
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
        "Certifique-se de que este campo não tenha mais de 500 caracteres."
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

pm.test('Retorna erro de descrição deve ter no máximo 500 caracteres.', function () {
    const jsonData = pm.response.json();

    pm.expect(jsonData.descricao[0]).to.eql('Certifique-se de que este campo não tenha mais de 500 caracteres.');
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

![Captura de Tela](../assets/criar_viagem/descricao_mais_500.png)
