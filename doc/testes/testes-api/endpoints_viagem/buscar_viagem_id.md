# Testes de API - Buscar Viagem por ID

## Detalhes do Recurso

| Campo        | Valor                         |
| ------------ | ----------------------------- |
| Método HTTP  | GET                           |
| Endpoint     | `/api/viagens/{id}/`          |
| Autenticação | Bearer Token                  |
| Caso de Uso  | CDU XX - Exibir Viagem por ID |

### Cabeçalhos da Requisição

```http
Authorization: Bearer <token>
Content-Type: application/json
```

### Parâmetros da URL

#### `/api/viagens/{id}/`

| Parâmetro | Tipo   | Obrigatório | Descrição               |
| --------- | ------ | ----------- | ----------------------- |
| id        | number | Sim         | Identificador da viagem |

## Casos de Teste

### [Teste API 01 - Buscar Viagem com ID Válido ](./buscar_viagem_id/caso_01.md)

### [Teste API 02 - Buscar Viagem sem Informar ID](./buscar_viagem_id/caso_02.md)

### [Teste API 04 - Buscar Viagem com ID Inexistente](./buscar_viagem_id/caso_04.md)
