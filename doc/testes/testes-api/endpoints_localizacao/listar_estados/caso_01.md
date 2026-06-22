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

| Validação             | Descrição                                           |
| --------------------- | --------------------------------------------------- |
| Status Code           | Retorno HTTP 200                                    |
| Estrutura da Resposta | Deve conter a estrutura esperada da resposta        |
| Campos Obrigatórios   | Estado deve possuir todos os campos obrigatórios    |
| Sigla do Estado       | Sigla do estado deve possuir exatamente duas letras |
| Content-Type          | Deve ser `application/json`                         |
| JSON Válido           | Resposta deve ser um JSON parseável                 |
| Performance           | Tempo de resposta menor que 2000 ms                 |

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
| Estrutura da Resposta | PASSED    |
| Campos Obrigatórios   | PASSED    |
| Sigla do Estado       | PASSED    |
| Content-Type          | PASSED    |
| JSON Válido           | PASSED    |
| Performance           | PASSED    |

---

## Evidências

![Captura de Tela](../assets/listar_estados/listar_estados_sucesso.png)
