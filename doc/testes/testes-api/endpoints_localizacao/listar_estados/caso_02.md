# Teste API 02 - Validar estrutura dos estados retornados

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
    }
  ]
}
```

---

## Validações Realizadas

| Validação             | Descrição                                           |
| --------------------- | --------------------------------------------------- |
| Status Code           | Retorno HTTP 200                                    |
| Quantidade de Estados | Quantidade de estados retornados deve estar correta |
| Estrutura dos Estados | Todos os estados devem possuir estrutura válida     |
| Content-Type          | Deve ser `application/json`                         |
| JSON Válido           | Resposta deve ser um JSON parseável                 |
| Performance           | Tempo de resposta menor que 2000 ms                 |

---

## Script de Teste

```javascript
pm.test("Status code é 200", function () {
  pm.response.to.have.status(200);
});

pm.test("Quantidade de estados está correta", function () {
  const jsonData = pm.response.json();

  pm.expect(jsonData.count).to.eql(jsonData.results.length);
});

pm.test("Todos os estados possuem estrutura válida", function () {
  const jsonData = pm.response.json();

  jsonData.results.forEach(function (estado) {
    pm.expect(estado.id).to.exist;

    pm.expect(estado.nome).to.exist;

    pm.expect(estado.sigla).to.exist;

    pm.expect(estado.sigla.length).to.eql(2);
  });
});

pm.test("Content-Type válido", function () {
  pm.response.to.have.header("Content-Type", "application/json");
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

| Item                  | Resultado |
| --------------------- | --------- |
| Status Code           | PASSED    |
| Quantidade de Estados | PASSED    |
| Estrutura dos Estados | PASSED    |
| Content-Type          | PASSED    |
| JSON Válido           | PASSED    |
| Performance           | PASSED    |

---

## Evidências

![Captura de Tela](../assets/listar_estados/listar_estados_estrutura.png)
