# Testes de API - Criar Servico

## Detalhes do Recurso

| Campo        | Valor              |
| ------------ | ------------------ |
| Metodo HTTP  | POST               |
| Endpoint     | `/api/servicos/`   |
| Autenticacao | Bearer Token       |

### Cabecalhos da Requisicao

```http
Authorization: Bearer <token>
Content-Type: application/json
```

### Corpo da Requisicao

```json
{
    "nome": string,
    "descricao": string,
    "capacidade_maxima": number,
    "preco_minimo": number,
    "preco_maximo": number,
    "imagem_capa": "base64",
    "categoria": number,
    "cidade": number,
    "tags": number[],
    "endereco": {
        "cep": string,
        "logradouro": string,
        "numero": string,
        "complemento": string
    },
    "horarios_funcionamento": [
        {
            "dia_semana": "DOM" | "SEG" | "TER" | "QUA" | "QUI" | "SEX" | "SAB",
            "hora_abertura": "HH:MM:SS",
            "hora_fechamento": "HH:MM:SS"
        }
    ]
}
```

## Casos de Teste

### [Teste API 01 - Criar Servico com Dados Validos](./criar_servico/caso_01.md)

### [Teste API 02 - Criar Servico sem Autenticacao](./criar_servico/caso_02.md)

### [Teste API 03 - Criar Servico com Usuario sem Perfil de Parceiro](./criar_servico/caso_03.md)

### [Teste API 04 - Criar Servico com Campo Obrigatorio Ausente](./criar_servico/caso_04.md)

### [Teste API 05 - Criar Servico com Preco Maximo Menor que Preco Minimo](./criar_servico/caso_05.md)

### [Teste API 06 - Criar Servico com Capacidade Invalida](./criar_servico/caso_06.md)

### [Teste API 07 - Criar Servico com Tags Fora da Categoria](./criar_servico/caso_07.md)

### [Teste API 08 - Criar Servico com Horarios Duplicados](./criar_servico/caso_08.md)
