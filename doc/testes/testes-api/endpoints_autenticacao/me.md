## GET - api/usuarios/auth/me/

## Caso de teste 1

Authorization: Bearer token  

### Testes para o caso 1

```javascript
pm.test("Status code is 200", function() {
    pm.response.to.have.status(200);
});

pm.test("Response contains required fields", function() {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property("user");
});

pm.test("Content-type is application/json", function() {
    pm.response.to.have.header("Content-type", "application/json");
});

pm.test("Response is a valid JSON", function() {
    pm.response.to.have.jsonBody();
});

pm.test("User details are correct", function() {
    var jsonData = pm.response.json();
    pm.expect(jsonData.user.email).to.eql("rudieroteste@gmail.com");
    pm.expect(jsonData.user.username).to.eql("rudieroteste");
    pm.expect(jsonData.user.nome).to.eql("rudieroteste");
});

pm.test("Response time is less than 2000ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(2000);
});

```

### Resultados

#### Resposta

![resposta](prints/image-9.png)

#### Testes

![resposta](prints/image-10.png)