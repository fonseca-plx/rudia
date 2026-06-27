# Testes de API - Marcos Alexandre

#### Teste API 01 - POST api/usuarios/rudieros/registro/

##### Objetivo do Teste

Validar que um usuário pode ser criado com sucesso quando todos os campos obrigatórios são informados corretamente.

##### Informações da Requisição

| Campo        | Valor                     |
| ------------ | ------------------------- |
| Método HTTP  | POST                      |
| Endpoint     | `/api/usuarios/rudieros/registro/`|
| Autenticação | Bearer Token              |

##### Cabeçalhos da Requisição

```http
Authorization: Bearer <token>
Content-Type: application/json
```

##### Corpo da Requisição

```json
{
  "username": "rafael_costa",
  "email": "rafael.costa@exemplo.com.br",
  "password": "SenhaForte!2026",
  "password_confirm": "SenhaForte!2026",
  "nome": "Rafael Costa",
  "telefone": "+55 11 98765-4321",
  "url_instagram": "https://instagram.com/rafael_costa",
  "url_facebook": "https://facebook.com/rafaelcosta",
  "url_x": "https://x.com/rafael_costa",
  "url_tiktok": "https://tiktok.com/@rafael_costa",
  "data_nascimento": "1995-08-15",
  "genero": "M"
}
```

##### Resposta Esperada

**Status Code:** `201 Created`

```json
{ 
    "message": "Rudiero cadastrado com sucesso!",
    "rudiero": {
      "id": 4,
      "username": "rafael_costa",
      "email": "rafael.costa@exemplo.com.br",
      "nome": "Rafael Costa",
      "telefone": "84987654321",
      "foto_perfil": null,
      "url_instagram": "https://instagram.com/rafael_costa",
      "url_facebook": "https://facebook.com/rafaelcosta",
      "url_x": "https://x.com/rafael_costa",
      "url_tiktok": "https://tiktok.com/@rafael_costa",
      "data_nascimento": "1995-08-15",
      "genero": "M",
      "genero_display": "Masculino",
      "date_joined": "2026-06-21T15:39:51.136786-03:00",
      "last_login": null
  }
}
```

##### Validações Realizadas

| Validação           | Descrição                  |
| ------------------- | -------------------------- |
| Status Code         | Retorno HTTP 201           |
| Campos Obrigatórios | Verificar o preenchimento de username,name,email,password |
| Estrutura JSON      | Resposta válida            |
| Performance         | Menor que 2000 ms          |

##### Script de Teste

```javascript
pm.test("Status code é 400 Bad Request (Rejeitou os dados vazios)", function (){
    pm.response.to.have.status(400);
});

pm.test("A resposta é um formato JSON válido", function () {
    pm.response.to.be.json;
});

pm.test("Status code é 201 OK", function () {
    pm.response.to.have.status(201);
});

pm.test("Os campos obrigatórios do rudiero estão presentes e preenchidos", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('rudiero');
    var rudiero = jsonData.rudiero;
    pm.expect(rudiero).to.have.property('username');
    pm.expect(rudiero.username).to.be.a('string').and.to.not.be.empty;
    pm.expect(rudiero).to.have.property('nome');
    pm.expect(rudiero.nome).to.be.a('string').and.to.not.be.empty;
    pm.expect(rudiero).to.have.property('email');
    pm.expect(rudiero.email).to.be.a('string').and.to.not.be.empty;
    pm.expect(rudiero).to.have.property('data_nascimento');
    pm.expect(rudiero.data_nascimento).to.be.a('string').and.to.not.be.empty;
    pm.expect(jsonData).to.have.property('message');
    pm.expect(jsonData.message).to.eql("Rudiero cadastrado com sucesso!");
});

pm.test("Tempo de resposta é menor que 2000ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(2000);
});

});
```

##### Resultado Obtido

| Item                  | Resultado |
| --------------------- | --------- |
| Status Code           | PASSED    |
| Estrutura da Resposta | PASSED    |
| Sucesso               | PASSED    |
| JSON Válido           | PASSED    |
| Performance           | FAILED    |

---

##### Evidências
![](prints/rudiero-registro.png)
---

#### Teste API 02 - POST api/usuarios/rudieros/registro/

##### Objetivo do Teste

Validar que o sistema impede a criação de um usuário quando o campo obrigatório `nome` não é informado.

##### Informações da Requisição

| Campo        | Valor                     |
| ------------ | ------------------------- |
| Método HTTP  | POST                      |
| Endpoint     | `/api/usuarios/rudieros/registro/`         |
| Autenticação | Bearer Token              |

##### Cabeçalhos da Requisição

```http
Authorization: Bearer <token>
Content-Type: application/json
```

##### Corpo da Requisição

```json
{
  "username": "Rodrigo",
  "email": "rodrigo.souza@exemplo.com.br",
  "password": "SenhaForte@2026",
  "password_confirm": "SenhaForte@2026",
  "nome": "",
  "telefone": "5584988889999",
  "url_instagram": "https://instagram.com/rodrigo_souza",
  "url_facebook": "https://facebook.com/rodrigosouza",
  "url_x": "https://x.com/rodrigo_souza",
  "url_tiktok": "https://tiktok.com/@rodrigo_souza",
  "data_nascimento": "1997-12-05",
  "genero": "M"
}
```

##### Resposta Esperada

**Status Code:** `400 Bad Request`

```json
{
   "nome": [
        "Este campo não pode estar em branco."
    ]
}
```

##### Validações Realizadas

| Validação               | Descrição                                      |
| ----------------------- | ---------------------------------------------- |
| Status Code             | Retorno HTTP 400                               |
| Persistência de Dados   | O usuário não deve ser criado                  |
| Mensagem de Erro        | Retornar mensagem informativa ao usuário       |
| Estrutura JSON          | Resposta válida                                |
| Performance             | Menor que 2000 ms                              |

##### Script de Teste

```javascript
pm.test("Status code é 400 Bad Request (Rejeitou os dados vazios)", function (){
    pm.response.to.have.status(400);
});

pm.test("A resposta é um formato JSON válido", function () {
    pm.response.to.be.json;
});

pm.test("A API retorna o erro de campo obrigatório para 'nome'", function () {
    var errors = pm.response.json();
    pm.expect(errors).to.have.property('nome');
    pm.expect(errors.nome).to.be.an('array');
    pm.expect(errors.nome.length).to.be.greaterThan(0);
});

pm.test("Tempo de resposta é menor que 2000ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(2000);
});
```

##### Resultado Obtido

| Item                  | Resultado |
| --------------------- | --------- |
| Status Code           | PASSED    |
| JSON Válido           | PASSED    |
| Tratamento Erro       | PASSED    |
| Escala Não Criada     | PASSED    |
| Performance           | PASSED    |

---
##### Evidências
![](prints/semnome.png)
---
#### Teste API 03 - PATCH api/usuarios/auth/me/update

##### Objetivo do Teste

Validar que o sistema atualiza corretamente o campo selecionado com as novas informações.

##### Cabeçalhos da Requisição

```http
Authorization: Bearer <token>
Content-Type: application/json
```

##### Corpo da Requisição

```json
{
  "user": {
    "nome": "Carolina Mendes Silva"
  }
}
```

##### Resposta Esperada

**Status Code:** `200 OK`

```json
{
    "user": {
        "id": 10,
        "username": "carolina_mendes",
        "email": "carolina.mendes@exemplo.com.br",
        "nome": "Carolina Mendes Silva",
        "telefone": "5531966665555",
        "foto_perfil": null,
        "url_instagram": "https://instagram.com/carol_mendes",
        "url_facebook": "https://facebook.com/carolinamendes",
        "url_x": "https://x.com/carol_mendes",
        "url_tiktok": "https://tiktok.com/@carol_mendes",
        "tipo_usuario": "RUDIERO",
        "tipo_usuario_display": "Rudiero",
        "date_joined": "2026-06-21T18:08:23.616233-03:00",
        "last_login": "2026-06-21T20:50:04.210436-03:00"
    }
}
```

##### Validações Realizadas

| Validação             | Descrição                                      |
| --------------------- | ---------------------------------------------- |
| Status Code           | Retorno HTTP 200                               |
| Estrutura JSON        | Resposta válida                                |
| Regra de Negócio      | O valor do campo deve ser alterado corretamente|
| Performance           | Menor que 2000 ms                              |

##### Script de Teste

```javascript
pm.test("Status code é 200 OK", function () {
    pm.response.to.have.status(200);
});

pm.test("A resposta é um formato JSON válido", function () {
    pm.response.to.be.json;
});

pm.test("O campo nome foi atualizado corretamente", function () {
    var jsonData = pm.response.json();
    var requestData = JSON.parse(pm.request.body.raw);
    
    pm.expect(jsonData).to.have.property('user');
    pm.expect(jsonData.user).to.have.property('nome');
    pm.expect(jsonData.user.nome).to.eql(requestData.nome);
});

pm.test("Tempo de resposta é menor que 2000ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(2000);
});
```

##### Resultado Obtido

| Item                  | Resultado |
| --------------------- | --------- |
| Status Code           | PASSED    |
| JSON Válido           | PASSED    |
| Dados Atualizados     | FAILED    |
| Performance           | PASSED    |

##### Evidências

---

#### Teste API 04 - GET api/usuarios/auth/me/

##### Objetivo do Teste

Validar que o sistema lista corretamente os dados do usuário logado.

##### Cabeçalhos da Requisição

```http
Authorization: Bearer <token>
Content-Type: application/json
```

##### Corpo da Requisição

```json
{
  
}
```
##### Resposta Esperada

**Status Code:** `200 OK`

```json
{
    "user": {
        "id": 10,
        "username": "carolina_mendes",
        "email": "carolina.mendes@exemplo.com.br",
        "nome": "Carolina Mendes",
        "telefone": "5531966665555",
        "foto_perfil": null,
        "url_instagram": "https://instagram.com/carol_mendes",
        "url_facebook": "https://facebook.com/carolinamendes",
        "url_x": "https://x.com/carol_mendes",
        "url_tiktok": "https://tiktok.com/@carol_mendes",
        "tipo_usuario": "RUDIERO",
        "tipo_usuario_display": "Rudiero",
        "date_joined": "2026-06-21T18:08:23.616233-03:00",
        "last_login": "2026-06-21T20:50:04.210436-03:00"
    }
}
```

##### Validações Realizadas

| Validação             | Descrição                                      |
| --------------------- | ---------------------------------------------- |
| Status Code           | Retorno HTTP 200                               |
| Estrutura JSON        | Resposta válida                                |
| Regra de Negócio      | Todo os campos de ser apresentados corretamente|
| Performance           | Menor que 2000 ms                              |
| Autenticação          | Teste de autenticação                          |

##### Script de Teste

```javascript
pm.test("Corpo da resposta é um JSON válido", function () {
    pm.response.to.be.json;
});

pm.test("Status code é 200 OK", function () {
    pm.response.to.have.status(200);
});

pm.test("Tempo de resposta é menor que 200ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(2000);
});

pm.test("Content-Type é application/json", function () {
    pm.response.to.have.header("Content-Type");
    pm.expect(pm.response.headers.get("Content-Type")).to.include("application/json");
});

pm.test("Resposta contém os campos obrigatórios do usuário", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('user');
    
    var user = jsonData.user;
    pm.expect(user).to.have.property('id');
    pm.expect(user).to.have.property('username');
    pm.expect(user).to.have.property('email');
    pm.expect(user).to.have.property('nome');
    pm.expect(user).to.have.property('tipo_usuario');
    pm.expect(user).to.have.property('tipo_usuario_display');
    pm.expect(user).to.have.property('telefone');
    pm.expect(user).to.have.property('foto_perfil');
    pm.expect(user).to.have.property('date_joined');
});

pm.test("A requisição enviou o cabeçalho de Autenticação", function () {
    var authHeader = pm.request.headers.get("Authorization");
    pm.expect(authHeader).to.not.be.undefined;
    pm.expect(authHeader).to.include("Bearer"); 
});
```

##### Resultado Obtido

| Item                  | Resultado |
| --------------------- | --------- |
| Status Code           | PASSED    |
| JSON Válido           | PASSED    |
| Dados Retornados      | PASSED    |
| Performance           | PASSED    |
| Usuário Autenticado   | PASSED    |

##### Evidências
![](prints/patch.png)
---

#### Teste API 05 - POST api/usuarios/parceiros/registro/

##### Objetivo do Teste

Validar que o sistema cria um usuário do tipo Parceiro corretamente.

##### Corpo da Requisição

```json
{
  {
  "username": "logistica_express_br",
  "email": "contato@logisticaexpress.com.br",
  "password": "SenhaForte#2026",
  "password_confirm": "SenhaForte#2026",
  "nome": "Logística Express do Brasil LTDA",
  "telefone": "5584999115544",
  "url_instagram": "https://instagram.com/logistica_express_br",
  "url_facebook": "https://facebook.com/logisticaexpressbr",
  "url_x": "https://x.com/logexpressbr",
  "url_tiktok": "https://tiktok.com/@logistica_express_br",
  "cnpj": "78456123000199"
 }
}
```
##### Resposta Esperada

**Status Code:** `200 OK`

```json
{
    "message": "Cadastro realizado com sucesso! Sua proposta está em análise.",
    "parceiro": {
        "id": 12,
        "username": "logistica_express_br",
        "email": "contato@logisticaexpress.com.br",
        "nome": "Logística Express do Brasil LTDA",
        "telefone": "5584999115544",
        "foto_perfil": null,
        "url_instagram": "https://instagram.com/logistica_express_br",
        "url_facebook": "https://facebook.com/logisticaexpressbr",
        "url_x": "https://x.com/logexpressbr",
        "url_tiktok": "https://tiktok.com/@logistica_express_br",
        "cnpj": "78456123000199",
        "ativo": false,
        "data_admissao": null,
        "proposta_status": {
            "status": "Em Análise",
            "data_criacao": "2026-06-23T00:12:35.184086Z",
            "comentario_moderador": null
        },
        "date_joined": "2026-06-22T21:12:33.237575-03:00",
        "last_login": null
    }
}
```

##### Validações Realizadas

| Validação             | Descrição                                      |
| --------------------- | ---------------------------------------------- |
| Status Code           | Retorno HTTP 201                               |
| Estrutura JSON        | Resposta válida                                |
| Regra de Negócio      | Cria Parceiro com status Em Análise e Inativo  |
| Performance           | Menor que 2000 ms                              |

##### Script de Teste

```javascript
pm.test("Status code é 201 Created", function () {
    pm.response.to.have.status(201);
});

pm.test("A resposta é um formato JSON válido", function () {
    pm.response.to.be.json;
});

pm.test("Tempo de resposta é menor que 2000ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(2000);
});

pm.test("Verifica a mensagem de sucesso e a estrutura principal", function () {
    var jsonData = pm.response.json();
    
    pm.expect(jsonData).to.have.property("message");
    pm.expect(jsonData.message).to.eql("Cadastro realizado com sucesso! Sua proposta está em análise.");
    pm.expect(jsonData).to.have.property("parceiro");
});

pm.test("Valida os dados do parceiro em relação ao que foi enviado", function () {
    var jsonData = pm.response.json();
    var requestData = JSON.parse(pm.request.body.raw);
    var parceiro = jsonData.parceiro;

    pm.expect(parceiro.username).to.eql(requestData.username);
    pm.expect(parceiro.email).to.eql(requestData.email);
    pm.expect(parceiro.nome).to.eql(requestData.nome);
    pm.expect(parceiro.telefone).to.eql(requestData.telefone);
    pm.expect(parceiro.cnpj).to.eql(requestData.cnpj);
});

pm.test("Valida as regras de negócio para novos parceiros (inativo e em análise)", function () {
    var parceiro = pm.response.json().parceiro;

    pm.expect(parceiro.ativo).to.be.false;
    pm.expect(parceiro.data_admissao).to.be.null;
    
    pm.expect(parceiro).to.have.property("proposta_status");
    pm.expect(parceiro.proposta_status.status).to.eql("Em Análise");
});

pm.test("Garante a segurança não retornando as senhas", function () {
    var parceiro = pm.response.json().parceiro;
    
    pm.expect(parceiro).to.not.have.property("password");
    pm.expect(parceiro).to.not.have.property("password_confirm");
});
```

##### Resultado Obtido

| Item                  | Resultado |
| --------------------- | --------- |
| Status Code           | PASSED    |
| JSON Válido           | PASSED    |
| Regra de Negócio      | PASSED    |
| Performance           | FAILED    |

##### Evidências
![](prints/parceiro.png)
---


#### Teste API 06 - POST api/usuarios/moderadores/registro/

##### Objetivo do Teste

Validar que o sistema cria um usuário do tipo Moderador corretamente.

##### Corpo da Requisição

```json
{
  "username": "roberto_alves_88",
  "email": "roberto.alves@exemplo.com.br",
  "password": "SenhaSegura@2026",
  "password_confirm": "SenhaSegura@2026",
  "nome": "Roberto Alves",
  "telefone": "5584999223344",
  "url_instagram": "https://instagram.com/roberto_alves_88",
  "url_facebook": "https://facebook.com/robertoalves88",
  "url_x": "https://x.com/roberto_alves",
  "url_tiktok": "https://tiktok.com/@roberto_alves",
  "tipo_usuario": "RUDIERO"
}
```
##### Resposta Esperada

**Status Code:** `200 OK`

```json
{
    "message": "Moderador cadastrado com sucesso!",
    "moderador": {
        "id": 14,
        "username": "roberto_alves_88",
        "email": "roberto.alves@exemplo.com.br",
        "nome": "Roberto Alves",
        "telefone": "5584999223344",
        "foto_perfil": null,
        "url_instagram": "https://instagram.com/roberto_alves_88",
        "url_facebook": "https://facebook.com/robertoalves88",
        "url_x": "https://x.com/roberto_alves",
        "url_tiktok": "https://tiktok.com/@roberto_alves",
        "tipo_usuario": "MODERADOR",
        "tipo_usuario_display": "Moderador",
        "date_joined": "2026-06-22T21:42:30.729302-03:00",
        "last_login": null
    }
}
```

##### Validações Realizadas

| Validação             | Descrição                                      |
| --------------------- | ---------------------------------------------- |
| Status Code           | Retorno HTTP 201                               |
| Estrutura JSON        | Resposta válida                                |
| Autenticação          | Verifica a existência do Token no cabeçalho da requisição |
| Regra de Negócio      | Cria Moderador corretamente                    |
| Integridade           | Valida a integridade dos dados                 |
| Performance           | Menor que 2000 ms                              |

##### Script de Teste

```javascript
pm.test("Status code é 201 Created", function () {
    pm.response.to.have.status(201);
});

pm.test("A resposta é um formato JSON válido", function () {
    pm.response.to.be.json;
});

pm.test("Tempo de resposta é menor que 2000ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(2000);
});

pm.test("A requisição foi enviada com um token de autorização (Admin)", function () {
    var authHeader = pm.request.headers.get("Authorization");
    pm.expect(authHeader).to.not.be.undefined;
    pm.expect(authHeader).to.include("Bearer"); 
});

pm.test("Verifica a mensagem de sucesso e a estrutura principal", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property("message");
    pm.expect(jsonData.message).to.eql("Moderador cadastrado com sucesso!");
    pm.expect(jsonData).to.have.property("moderador");
});

pm.test("Valida os dados do moderador em relação ao que foi enviado", function () {
    var jsonData = pm.response.json();
    var requestData = JSON.parse(pm.request.body.raw);
    var moderador = jsonData.moderador;

    pm.expect(moderador.username).to.eql(requestData.username);
    pm.expect(moderador.email).to.eql(requestData.email);
    pm.expect(moderador.nome).to.eql(requestData.nome);
    pm.expect(moderador.telefone).to.eql(requestData.telefone);
});

pm.test("Valida a regra de negócio (O usuário criado é estritamente MODERADOR)", function () {
    var moderador = pm.response.json().moderador;
    pm.expect(moderador.tipo_usuario).to.eql("MODERADOR");
    pm.expect(moderador.tipo_usuario_display).to.eql("Moderador");
});

pm.test("Garante a segurança não retornando as senhas", function () {
    var moderador = pm.response.json().moderador;
    pm.expect(moderador).to.not.have.property("password");
    pm.expect(moderador).to.not.have.property("password_confirm");
});
```

##### Resultado Obtido

| Item                  | Resultado |
| --------------------- | --------- |
| Status Code           | PASSED    |
| JSON Válido           | PASSED    |
| Regra de Negócio      | PASSED    |
| Autenticação          | PASSED    |
| Performance           | FAILED    |

##### Evidências
![](prints/moderador.png)
---

#### Teste API 07 - POST api/usuarios/administradores/registro/

##### Objetivo do Teste

Validar que o sistema cria um usuário do tipo administrador conforme as regras de negócio estabelecidas.

##### Corpo da Requisição

```json
{
  {
  "username": "beatriz_souza77",
  "email": "beatriz.souza@exemplo.com.br",
  "password": "SenhaForte#2026",
  "password_confirm": "SenhaForte#2026",
  "nome": "Beatriz Souza",
  "telefone": "5584988776655",
  "url_instagram": "https://instagram.com/beatriz_souza77",
  "url_facebook": "https://facebook.com/beatrizsouza77",
  "url_x": "https://x.com/beatriz_souza77",
  "url_tiktok": "https://tiktok.com/@beatriz_souza77",
  "tipo_usuario": "RUDIERO"
 }
}
```
##### Resposta Esperada

**Status Code:** `200 OK`

```json
{
    {
    "message": "Administrador cadastrado com sucesso!",
    "administrador": {
        "id": 16,
        "username": "beatriz_souza77",
        "email": "beatriz.souza@exemplo.com.br",
        "nome": "Beatriz Souza",
        "telefone": "5584988776655",
        "foto_perfil": null,
        "url_instagram": "https://instagram.com/beatriz_souza77",
        "url_facebook": "https://facebook.com/beatrizsouza77",
        "url_x": "https://x.com/beatriz_souza77",
        "url_tiktok": "https://tiktok.com/@beatriz_souza77",
        "tipo_usuario": "ADMINISTRADOR",
        "tipo_usuario_display": "Administrador",
        "date_joined": "2026-06-22T22:03:47.696493-03:00",
        "last_login": null
    }
}
```

##### Validações Realizadas

| Validação             | Descrição                                      |
| --------------------- | ---------------------------------------------- |
| Status Code           | Retorno HTTP 201                               |
| Estrutura JSON        | Resposta válida                                |
| Autenticação          | Verifica a existência do Token no cabeçalho da requisição |
| Regra de Negócio      | Cria Moderador corretamente                    |
| Integridade           | Valida a integridade dos dados                 |
| Performance           | Menor que 2000 ms                              |

##### Script de Teste

```javascript
pm.test("Status code é 201 Created", function () {
    pm.response.to.have.status(201);
});

pm.test("A resposta é um formato JSON válido", function () {
    pm.response.to.be.json;
});

pm.test("Tempo de resposta é menor que 2000ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(2000);
});

pm.test("A requisição foi enviada com um token de autorização (Superusuário)", function () {
    var authHeader = pm.request.headers.get("Authorization");
    pm.expect(authHeader).to.not.be.undefined;
    pm.expect(authHeader).to.include("Bearer"); 
});

pm.test("Verifica a mensagem de sucesso e a estrutura principal", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property("message");
    pm.expect(jsonData.message).to.eql("Administrador cadastrado com sucesso!");
    pm.expect(jsonData).to.have.property("administrador");
});

pm.test("Valida os dados do administrador em relação ao que foi enviado", function () {
    var jsonData = pm.response.json();
    var requestData = JSON.parse(pm.request.body.raw);
    var admin = jsonData.administrador;

    pm.expect(admin.username).to.eql(requestData.username);
    pm.expect(admin.email).to.eql(requestData.email);
    pm.expect(admin.nome).to.eql(requestData.nome);
    pm.expect(admin.telefone).to.eql(requestData.telefone);
});

pm.test("Valida a regra de negócio (O usuário criado é estritamente ADMINISTRADOR)", function () {
    var admin = pm.response.json().administrador;
    pm.expect(admin.tipo_usuario).to.eql("ADMINISTRADOR");
    pm.expect(admin.tipo_usuario_display).to.eql("Administrador");
});

pm.test("Garante a segurança não retornando as senhas", function () {
    var admin = pm.response.json().administrador;
    pm.expect(admin).to.not.have.property("password");
    pm.expect(admin).to.not.have.property("password_confirm");
});
```

##### Resultado Obtido

| Item                  | Resultado |
| --------------------- | --------- |
| Status Code           | PASSED    |
| JSON Válido           | PASSED    |
| Regra de Negócio      | PASSED    |
| Autenticação          | PASSED    |
| Performance           | FAILED    |

##### Evidências
![](prints/administrador.png)
---
