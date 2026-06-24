# Testes de API - Buscar Servico por ID

## Detalhes do Recurso

| Campo        | Valor                 |
| ------------ | --------------------- |
| Metodo HTTP  | GET                   |
| Endpoint     | `/api/servicos/{id}/` |
| Autenticacao | Nao obrigatoria       |

### Cabecalhos da Requisicao

```http
Content-Type: application/json
```

### Parametros da URL

#### `/api/servicos/{id}/`

| Parametro | Tipo   | Obrigatorio | Descricao                 |
| --------- | ------ | ----------- | ------------------------- |
| id        | number | SIM         | Identificador do servico  |

## Casos de Teste

### [Teste API 01 - Buscar Servico com ID Valido](./buscar_servico_id/caso_01.md)

### [Teste API 02 - Buscar Servico sem Informar ID](./buscar_servico_id/caso_02.md)

### [Teste API 03 - Buscar Servico com ID Inexistente](./buscar_servico_id/caso_03.md)

### [Teste API 04 - Buscar Servico Inativo](./buscar_servico_id/caso_04.md)
