# Teste API 03 - Buscar cidades sem resultados

## Endpoint

GET

/api/localizacao/cidades/?nome=CidadeInexistente

---

## Parâmetros da Requisição

| Parâmetro | Tipo   | Obrigatório | Descrição                         |
| --------- | ------ | ----------- | --------------------------------- |
| nome      | string | NÃO         | Busca cidades pelo nome informado |

---

## Resposta Esperada

**Status Code:** `200 OK`

```json
{
  "count": 0,
  "results": []
}
```

---

## Validações Realizadas

| Validação             | Descrição                                            |
| --------------------- | ---------------------------------------------------- |
| Status Code           | Retorno HTTP 200                                     |
| Estrutura da Resposta | Deve conter `count` e `results`                      |
| Filtro inexistente    | Não deve retornar cidades quando o filtro não existe |
| Content-Type          | Deve ser `application/json`                          |
| JSON Válido           | Resposta deve ser um JSON parseável                  |
| Performance           | Tempo de resposta menor que 2000 ms                  |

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

pm.test("Não deve retornar cidades para filtro inexistente", function () {
  const jsonData = pm.response.json();

  pm.expect(jsonData.count).to.eql(0);

  pm.expect(jsonData.results.length).to.eql(0);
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

| Item                         | Resultado |
| ---------------------------- | --------- |
| Status Code                  | PASSED    |
| Estrutura da Resposta        | PASSED    |
| Filtro inexistente (cidades) | PASSED    |
| Content-Type                 | PASSED    |
| JSON Válido                  | PASSED    |
| Performance                  | PASSED    |

---

## Evidências

![Captura de Tela](../assets/buscar_cidades/buscar_cidades_sem_resultado.png)
