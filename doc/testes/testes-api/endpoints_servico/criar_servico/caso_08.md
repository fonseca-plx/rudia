## Teste API 08 - Criar Servico com Horarios Duplicados

### Corpo da Requisicao

```json
{
    "nome": "Passeio de Buggy pelas Dunas",
    "descricao": "Passeio guiado pelas principais dunas da regiao com paradas para fotos.",
    "capacidade_maxima": 4,
    "preco_minimo": 180.0,
    "preco_maximo": 320.0,
    "imagem_capa": "<imagem-base64>",
    "categoria": 3,
    "cidade": 1,
    "tags": [7, 8],
    "endereco": {
        "cep": "59000000",
        "logradouro": "Avenida Praia de Ponta Negra",
        "numero": "1200",
        "complemento": "Quiosque 03"
    },
    "horarios_funcionamento": [
        {
            "dia_semana": "SEG",
            "hora_abertura": "08:00:00",
            "hora_fechamento": "12:00:00"
        },
        {
            "dia_semana": "SEG",
            "hora_abertura": "13:00:00",
            "hora_fechamento": "17:00:00"
        }
    ]
}
```

### Resposta Esperada

**Status Code:** `400 Bad Request`

```json
{
    "horarios_funcionamento": [
        "Não pode haver horários duplicados para o mesmo dia da semana."
    ]
}
```

### Validacoes Realizadas

| Validacao      | Descricao                               |
| -------------- | --------------------------------------- |
| Status Code    | Retorno HTTP 400                        |
| Horarios       | Bloqueia dias da semana duplicados      |
| Content-Type   | Content-Type valido                     |
| Estrutura JSON | Resposta valida                         |
| Performance    | Menor que 2000 ms                       |

### Script de Teste

```javascript
pm.test('Status code e 400', function () {
    pm.response.to.have.status(400);
});

pm.test('Retorna erro para horarios_funcionamento', function () {
    const jsonData = pm.response.json();
    pm.expect(jsonData.horarios_funcionamento).to.exist;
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
| Horarios       | PENDENTE  |
| Content-Type   | PENDENTE  |
| Estrutura JSON | PENDENTE  |
| Performance    | PENDENTE  |

### Evidencias

> Adicionar captura em `../assets/criar_servico/horarios_duplicados.png`.
