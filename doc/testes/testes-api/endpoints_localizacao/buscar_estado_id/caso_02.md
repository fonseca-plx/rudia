# Teste API 02 - Buscar estado com ID inexistente

## Endpoint

GET

/api/localizacao/estados/999999/

---

## Parâmetros da URL

| Parâmetro | Tipo   | Obrigatório | Descrição               |
| --------- | ------ | ----------- | ----------------------- |
| id        | number | SIM         | Identificador do estado |

---

## Resposta Esperada

**Status Code:** `404 NOT FOUND`

```json
{
  "error": "Estado não encontrado"
}
```

---

## Validações Realizadas

| Validação        | Descrição                                     |
| ---------------- | --------------------------------------------- |
| Status Code      | Retorno HTTP 404                              |
| Mensagem de erro | Deve informar que o estado não foi encontrado |
| Content-Type     | Content-Type deve ser application/json        |
| Estrutura JSON   | Resposta deve possuir campo de erro           |
| Performance      | Tempo de resposta menor que 2000 ms           |

---

## Script de Teste

```javascript
pm.test("Status code é 404", function () {
  pm.response.to.have.status(404);
});

pm.test("Resposta possui mensagem de erro", function () {
  const jsonData = pm.response.json();

  pm.expect(jsonData).to.have.property("error");
});

pm.test("Mensagem informa estado inexistente", function () {
  const jsonData = pm.response.json();

  pm.expect(jsonData.error).to.eql("Estado não encontrado");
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

| Item             | Resultado |
| ---------------- | --------- |
| Status Code      | PASSED    |
| Mensagem de erro | PASSED    |
| Content-Type     | PASSED    |
| Estrutura JSON   | PASSED    |
| Performance      | PASSED    |

---

## Evidências

![Captura de Tela](../assets/buscar_estado_id/estado_id_inexistente.png)
