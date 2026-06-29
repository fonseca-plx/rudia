## POST - api/usuarios/auth/refresh/

## Caso de teste 1

Authorization: Bearer token

"refresh": "..."

### Testes para o caso 1

```javascript
pm.test("Status code is 200", function() {
    pm.response.to.have.status(200);
});

pm.test("Response contains required fields", function() {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property("access");
    pm.expect(jsonData).to.have.property("refresh");
});

pm.test("Content-type is application/json", function() {
    pm.response.to.have.header("Content-type", "application/json");
});

pm.test("Response is a valid JSON", function() {
    pm.response.to.have.jsonBody();
});

pm.test("Response time is less than 2000ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(2000);
});
```

### Resultados

#### Resposta

![alt text](prints/image-11.png)

#### Testes

![alt text](prints/image-12.png)