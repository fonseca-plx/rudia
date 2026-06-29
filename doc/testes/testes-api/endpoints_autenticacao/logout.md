## POST - api/usuarios/auth/logout/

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
    pm.expect(jsonData).to.have.property("message");
});

pm.test("Content-type is application/json", function() {
    pm.response.to.have.header("Content-type", "application/json");
});

pm.test("Response time is less than 2000ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(2000);
});

```

### Resultados

#### Resposta

![resposta](prints/image-7.png)

#### Testes

![alt text](prints/image-8.png)