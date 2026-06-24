## Teste API 03 - Criar Servico com Usuario sem Perfil de Parceiro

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
            "hora_fechamento": "17:00:00"
        }
    ]
}
```

### Resposta Esperada

**Status Code:** `403 Forbidden`

```json
{
    "detail": "Você não tem permissão para executar essa ação."
}
```

### Validacoes Realizadas

| Validacao      | Descricao                            |
| -------------- | ------------------------------------ |
| Status Code    | Retorno HTTP 403                     |
| Permissao      | Bloqueia usuario que nao e parceiro  |
| Content-Type   | Content-Type valido                  |
| Estrutura JSON | Resposta valida                      |
| Performance    | Menor que 2000 ms                    |

### Script de Teste

```javascript
pm.test('Status code e 403', function () {
    pm.response.to.have.status(403);
});

pm.test('Retorna mensagem de permissao', function () {
    const jsonData = pm.response.json();
    pm.expect(jsonData.detail).to.exist;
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
| Permissao      | PENDENTE  |
| Content-Type   | PENDENTE  |
| Estrutura JSON | PENDENTE  |
| Performance    | PENDENTE  |

### Evidencias

> Adicionar captura em `../assets/criar_servico/usuario_nao_parceiro.png`.
