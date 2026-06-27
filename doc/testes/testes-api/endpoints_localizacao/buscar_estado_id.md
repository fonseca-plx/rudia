# Testes de API - Buscar Estado por ID

## Detalhes do Recurso

| Campo        | Valor                            |
| ------------ | -------------------------------- |
| Método HTTP  | GET                              |
| Endpoint     | `/api/localizacao/estados/{id}/` |
| Autenticação | Não requer autenticação          |
| Caso de Uso  | Exibir estado por ID             |

---

## Parâmetros da URL

### `/api/localizacao/estados/{id}/`

| Parâmetro | Tipo   | Obrigatório | Descrição               |
| --------- | ------ | ----------- | ----------------------- |
| id        | number | SIM         | Identificador do estado |

---

## Casos de Teste

### [Teste API 01 - Buscar estado com ID válido](./buscar_estado_id/caso_01.md)

### [Teste API 02 - Buscar estado com ID inexistente](./buscar_estado_id/caso_02.md)
