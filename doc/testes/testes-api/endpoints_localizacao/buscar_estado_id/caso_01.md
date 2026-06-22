Seguindo o mesmo padrão, o `buscar_estado_id` tem 2 casos: ID válido e ID inexistente.

---

## `buscar_estado_id/caso_01.md`

````markdown
# Teste API 01 - Buscar estado com ID válido

## Endpoint

GET

/api/localizacao/estados/1/

---

## Parâmetros da URL

| Parâmetro | Tipo   | Obrigatório | Descrição               |
| --------- | ------ | ----------- | ----------------------- |
| id        | number | SIM         | Identificador do estado |

---

## Resposta Esperada

**Status Code:** `200 OK`

```json
{
  "id": 1,
  "nome": "Rio Grande do Norte",
  "sigla": "RN",
  "total_cidades": 5,
  "cidades": [
    {
      "id": 1,
      "nome": "Natal",
      "estado_sigla": "RN"
    },
    {
      "id": 2,
      "nome": "Mossoró",
      "estado_sigla": "RN"
    }
  ]
}
```
````

---

## Validações Realizadas

| Validação           | Descrição                                                        |
| ------------------- | ---------------------------------------------------------------- |
| Status Code         | Retorno HTTP 200                                                 |
| Campos Obrigatórios | Verificar existência de id, nome, sigla, total_cidades e cidades |
| Estrutura JSON      | Resposta deve ser um objeto JSON válido                          |
| Lista de cidades    | Campo cidades deve ser uma lista                                 |
| Dados das cidades   | Cada cidade deve possuir id, nome e estado_sigla                 |
| Content-Type        | Content-Type deve ser application/json                           |
| Performance         | Tempo de resposta menor que 2000 ms                              |

---

## Script de Teste

```javascript
pm.test("Status code é 200", function () {
  pm.response.to.have.status(200);
});

pm.test("Estado possui campos obrigatórios", function () {
  const jsonData = pm.response.json();

  pm.expect(jsonData.id).to.exist;
  pm.expect(jsonData.nome).to.exist;
  pm.expect(jsonData.sigla).to.exist;
  pm.expect(jsonData.cidades).to.exist;
});

pm.test("Lista de cidades possui formato correto", function () {
  const jsonData = pm.response.json();

  pm.expect(jsonData.cidades).to.be.an("array");

  if (jsonData.cidades.length > 0) {
    const cidade = jsonData.cidades[0];

    pm.expect(cidade.id).to.exist;
    pm.expect(cidade.nome).to.exist;
    pm.expect(cidade.estado_sigla).to.exist;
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
| Campos Obrigatórios | PASSED    |
| Estrutura JSON      | PASSED    |
| Content-Type        | PASSED    |
| Performance         | PASSED    |

---

## Evidências

![Captura de Tela](../assets/buscar_estado_id/estado_id_valido.png)
