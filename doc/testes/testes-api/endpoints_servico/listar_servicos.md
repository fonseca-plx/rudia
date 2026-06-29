# Testes de API - Listar Servicos

## Detalhes do Recurso

| Campo        | Valor            |
| ------------ | ---------------- |
| Metodo HTTP  | GET              |
| Endpoint     | `/api/servicos/` |
| Autenticacao | Nao obrigatoria  |

### Cabecalhos da Requisicao

```http
Content-Type: application/json
```

### Parametros de Consulta

#### `/api/servicos/?page={page}&size={size}`

| Parametro | Tipo   | Obrigatorio | Descricao                                |
| --------- | ------ | ----------- | ---------------------------------------- |
| page      | number | NAO         | Numero da pagina. Padrao: 1              |
| size      | number | NAO         | Quantidade por pagina. Padrao: 10, max: 100 |

## Casos de Teste

### [Teste API 01 - Listar Servicos com Sucesso](./listar_servicos/caso_01.md)

### [Teste API 02 - Listar Servicos com Paginacao](./listar_servicos/caso_02.md)

### [Teste API 03 - Listar Servicos com Parametros Invalidos](./listar_servicos/caso_03.md)

### [Teste API 04 - Listar Servicos com Size Acima do Limite](./listar_servicos/caso_04.md)
