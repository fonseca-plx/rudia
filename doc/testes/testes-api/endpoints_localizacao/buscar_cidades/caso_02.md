# Teste API 02 - Filtrar cidades por estado

## Endpoint

GET

/api/localizacao/cidades/?estado_sigla=RN

---

## Parâmetros da Requisição

| Parâmetro    | Tipo   | Obrigatório | Descrição                           |
| ------------ | ------ | ----------- | ----------------------------------- |
| estado_sigla | string | NÃO         | Filtra cidades pela sigla do estado |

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

| Validação           | Descrição                                                       |
| ------------------- | --------------------------------------------------------------- |
| Status Code         | Retorno HTTP 200                                                |
| Filtro por estado   | Todas as cidades retornadas devem pertencer ao estado informado |
| Campos Obrigatórios | Verificar existência de id, nome, estado e total_imagens        |
| Content-Type        | Content-Type deve ser application/json                          |
| Estrutura JSON      | Resposta deve possuir count e results                           |
| Performance         | Tempo de resposta menor que 2000 ms                             |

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

pm.test("Todas as cidades pertencem ao estado filtrado", function () {
  const jsonData = pm.response.json();

  jsonData.results.forEach(function (cidade) {
    pm.expect(cidade.estado.sigla).to.eql("RN");
  });
});

pm.test("Cidade possui campos obrigatórios", function () {
  const jsonData = pm.response.json();

  if (jsonData.results.length > 0) {
    const cidade = jsonData.results[0];

    pm.expect(cidade.id).to.exist;
    pm.expect(cidade.nome).to.exist;
    pm.expect(cidade.estado).to.exist;
    pm.expect(cidade.total_imagens).to.exist;
  }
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
| Filtro por estado   | PASSED    |
| Campos Obrigatórios | PASSED    |
| Content-Type        | PASSED    |
| Estrutura JSON      | PASSED    |
| Performance         | PASSED    |

---

## Evidências

![Captura de Tela](../assets/buscar_cidades/buscar_cidades_filtro_estado.png)
