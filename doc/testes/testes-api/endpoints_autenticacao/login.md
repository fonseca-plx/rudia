## POST - api/usuarios/auth/login/

## Caso de teste 1

"email": "rudieroteste@gmail.com"</br>
"password": "asda1234asd"

### Testes para o caso 1

```javascript
pm.test("Login returns a valid JWT token", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.access).to.exist;
    pm.expect(jsonData.access).to.be.a("string");
    pm.expect(jsonData.refresh).to.exist;
    pm.expect(jsonData.refresh).to.a("string"); 
});

pm.test("Status code is 200", function() {
    pm.response.to.have.status(200);
});

pm.test("Response contains required fields", function() {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property("refresh");
    pm.expect(jsonData).to.have.property("access");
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

![resposta](prints/image.png)

#### Testes

![testes](prints/image-2.png)

## Caso de teste 2

"email": "rudieroteste@gmail.com' OR '1'='1"</br>
"password": "asda1234asd"

### Testes para o caso 2

```
pm.test("SQL Injection Blocked - Security Check", function () {
    pm.response.to.not.have.status(500);
    pm.response.to.not.have.status(200);
    pm.expect(pm.response.code).to.be.oneOf([400, 401]);
});
```

### Resultados

#### Resposta

![resposta](prints/image-3.png)

#### Testes

![testes](prints/image-4.png)

## Caso de teste 3

/usuarios/auth/login/teste</br>
"email": "rudieroteste@gmail.com"</br>
"password": "asda1234asd"

### Testes para o caso 3

```
pm.test("Status code is 404", function() {
    pm.response.to.have.status(404);
});
```

### Resultados

#### Resposta

![resposta](prints/image-5.png)

#### Testes

![testes](prints/image-6.png)