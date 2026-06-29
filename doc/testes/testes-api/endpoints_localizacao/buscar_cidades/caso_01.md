# Teste API 01 - Buscar cidades com sucesso

## Endpoint

GET

/api/localizacao/cidades/

---

## Resposta Esperada

**Status Code:** `200 OK`

```json
{
  "count": 2,
  "results": [
    {
      "id": 1,
      "nome": "Natal",
      "estado": {
        "id": 1,
        "nome": "Rio Grande do Norte",
        "sigla": "RN"
      },
      "total_imagens": 3
    },
    {
      "id": 2,
      "nome": "Mossoró",
      "estado": {
        "id": 1,
        "nome": "Rio Grande do Norte",
        "sigla": "RN"
      },
      "total_imagens": 1
    }
  ]
}
```

---

## Validações Realizadas

| Validação             | Descrição                                                  |
| --------------------- | ---------------------------------------------------------- |
| Status Code           | Retorno HTTP 200                                           |
| Estrutura da Resposta | Deve conter `count` e `results`                            |
| Campos Obrigatórios   | Cidade deve conter `id`, `nome`, `estado`, `total_imagens` |
| Estado da Cidade      | Estado deve possuir dados válidos                          |
| Content-Type          | Deve ser `application/json`                                |
| JSON Válido           | Resposta deve ser um JSON parseável                        |
| Performance           | Tempo de resposta menor que 2000 ms                        |

---

## Script de Teste

```javascript
pm.test("Status code é 200", function () {
  pm.response.to.have.status(200);
});

pm.test("Resposta possui estrutura esperada", function () {
  const jsonData = pm.response.json();

  pm.expect(jsonData.count).to.exist;
  pm.expect(jsonData.results).to.exist;

  pm.expect(jsonData.results).to.be.an("array");
});

pm.test("Cidade possui campos obrigatórios", function () {
  const jsonData = pm.response.json();

  const cidade = jsonData.results[0];

  pm.expect(cidade.id).to.exist;
  pm.expect(cidade.nome).to.exist;
  pm.expect(cidade.estado).to.exist;
  pm.expect(cidade.total_imagens).to.exist;
});

pm.test("Estado da cidade possui dados válidos", function () {
  const jsonData = pm.response.json();

  const estado = jsonData.results[0].estado;

  pm.expect(estado.id).to.exist;
  pm.expect(estado.nome).to.exist;
  pm.expect(estado.sigla).to.exist;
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

| Item                | Resultado |
| ------------------- | --------- |
| Status Code         | PASSED    |
| Campos Obrigatórios | PASSED    |
| Estado da Cidade    | PASSED    |
| Content-Type        | PASSED    |
| Estrutura JSON      | PASSED    |
| JSON Válido         | PASSED    |
| Performance         | PASSED    |

---

## Evidências

![Captura de Tela](../assets/buscar_cidades/buscar_cidades_sucesso.png)
