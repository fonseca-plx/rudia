# Testes de API - Buscar Viagens do Rudiero

## Detalhes do Recurso

| Campo        | Valor                                 |
| ------------ | ------------------------------------- |
| Método HTTP  | GET                                   |
| Endpoint     | `/api/usuarios/rudieros/{id}/viagens` |
| Autenticação | Bearer Token                          |

### Cabeçalhos da Requisição

```http
Authorization: Bearer <token>
Content-Type: application/json
```

### Parâmetros da URL

#### `/api/usuarios/rudieros/{id}/viagens`

| Parâmetro | Tipo   | Obrigatório | Descrição                |
| --------- | ------ | ----------- | ------------------------ |
| id        | number | SIM         | Identificador do rudiero |

## Casos de Teste

### [Teste API 01 - Buscar Viagens do Rudiero Válido](./buscar_viagem_id/caso_01.md)

### [Teste API 02 - Buscar Viagens do Rudiero Inexistente](./buscar_viagem_id/caso_02.md)
