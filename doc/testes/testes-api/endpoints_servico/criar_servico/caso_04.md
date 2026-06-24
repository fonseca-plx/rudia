## Teste API 04 - Criar Servico com Campo Obrigatorio Ausente

### Corpo da Requisicao

```json
{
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
            "hora_fechamento": "17:00:00"
        }
    ]
}
```

### Resposta Esperada

**Status Code:** `400 Bad Request`

```json
{
    "nome": [
        "Este campo é obrigatório."
    ]
}
```

### Validacoes Realizadas

| Validacao          | Descricao                         |
| ------------------ | --------------------------------- |
| Status Code        | Retorno HTTP 400                  |
| Campo Obrigatorio  | Retorna erro para o campo ausente |
| Content-Type       | Content-Type valido               |
| Estrutura JSON     | Resposta valida                   |
| Performance        | Menor que 2000 ms                 |

### Script de Teste

```javascript
pm.test('Status code e 400', function () {
    pm.response.to.have.status(400);
});

pm.test('Retorna erro para o campo nome', function () {
    const jsonData = pm.response.json();
    pm.expect(jsonData.nome).to.exist;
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

| Item              | Resultado |
| ----------------- | --------- |
| Status Code       | PENDENTE  |
| Campo Obrigatorio | PENDENTE  |
| Content-Type      | PENDENTE  |
| Estrutura JSON    | PENDENTE  |
| Performance       | PENDENTE  |

### Evidencias

> Adicionar captura em `../assets/criar_servico/sem_nome.png`.
