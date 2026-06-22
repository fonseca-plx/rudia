# Testes de API - Buscar Viagem por ID

## Detalhes do Recurso

| Campo        | Valor                         |
| ------------ | ----------------------------- |
| Método HTTP  | GET                           |
| Endpoint     | `/api/viagens/{id}/`          |
| Autenticação | Bearer Token                  |
<<<<<<< HEAD
=======
| Caso de Uso  | CDU XX - Exibir Viagem por ID |
>>>>>>> 832da81236d6154030e42e708e532ce5f493da09

### Cabeçalhos da Requisição

```http
Authorization: Bearer <token>
Content-Type: application/json
```

### Parâmetros da URL

#### `/api/viagens/{id}/`

| Parâmetro | Tipo   | Obrigatório | Descrição               |
| --------- | ------ | ----------- | ----------------------- |
| id        | number | SIM         | Identificador da viagem |


## Casos de Teste

### [Teste API 01 - Buscar Viagem com ID Válido ](./buscar_viagem_id/caso_01.md)

### [Teste API 02 - Buscar Viagem sem Informar ID](./buscar_viagem_id/caso_02.md)

### [Teste API 03 - Buscar Viagem com ID Inexistente](./buscar_viagem_id/caso_03.md)

