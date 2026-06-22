# Teste API 01 - Listar estados com sucesso

## Endpoint

GET

/api/localizacao/estados/

---

## Resposta Esperada

**Status Code:** `200 OK`

```json
{
  "count": 2,
  "results": [
    {
      "id": 1,
      "nome": "Rio Grande do Norte",
      "sigla": "RN"
    },
    {
      "id": 2,
      "nome": "São Paulo",
      "sigla": "SP"
    }
  ]
}
```

---

## Validações Realizadas

| Validação           | Descrição                                |
| ------------------- | ---------------------------------------- |
| Status Code         | Retorno HTTP 200                         |
| Campos Obrigatórios | Verificar existência de id, nome e sigla |
| Content-Type        | Content-Type deve ser application/json   |
| Estrutura JSON      | Resposta deve possuir count e results    |
| Lista de estados    | Results deve ser uma lista               |
| Performance         | Tempo de resposta menor que 2000 ms      |

---

## Script de Teste

```javascript
pm.test("Status code é 200", function () {
  pm.response.to.have.status(200);
});

pm.test("Resposta possui estrutura esperada", function () {
  const jsonData = pm.response.json();

  pm.expect(jsonData).to.have.property("count");
  pm.expect(jsonData).to.have.property("results");

  pm.expect(jsonData.results).to.be.an("array");
});

pm.test("Estado possui campos obrigatórios", function () {
  const jsonData = pm.response.json();

  const estado = jsonData.results[0];

  pm.expect(estado.id).to.exist;
  pm.expect(estado.nome).to.exist;
  pm.expect(estado.sigla).to.exist;
});

pm.test("Sigla do estado possui duas letras", function () {
  const jsonData = pm.response.json();

  const estado = jsonData.results[0];

  pm.expect(estado.sigla.length).to.eql(2);
});

pm.test("Content-Type válido", function () {
  pm.response.to.have.header("Content-Type", /application\/json/);
});

pm.test("Resposta é JSON válido", function () {
  pm.response.to.have.jsonBody();
});

pm.test("Tempo de resposta aceitável", function () {
  pm.expect(pm.response.responseTime).to.be.below(2000);
});
```

---

## Resultado Obtido

| Item                | Resultado |
| ------------------- | --------- |
| Status Code         | PASSED    |
| Campos Obrigatórios | PASSED    |
| Content-Type        | PASSED    |
| Estrutura JSON      | PASSED    |
| Performance         | PASSED    |

---

## Evidências

![Captura de Tela](../assets/listar_estados/listar_estados_sucesso.png)
