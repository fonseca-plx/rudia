# Testes de API - Criar Viagem

## CDU 01 - Criar Viagem Personalizada

### Objetivo

O objetivo dos testes de **Criação de Viagem Personalizada** é validar todo o processo de criação de uma viagem, garantindo que usuários Rudieros logados possam informar os dados necessários, selecionar serviços compatíveis e cadastrar viagens de acordo com as regras de negócio definidas pelo sistema. Além disso, os testes visam verificar a correta validação dos dados fornecidos, a compatibilidade entre localidade, capacidade e serviços selecionados, o tratamento adequado de entradas inválidas, a aplicação das restrições de negócio e a consistência das respostas retornadas pela API durante todo o fluxo de criação da viagem.

### Detalhes do Recurso

| Campo        | Valor                               |
| ------------ | ----------------------------------- |
| Método HTTP  | POST                                |
| Endpoint     | `/api/viagens/`                     |
| Autenticação | Bearer Token                        |
| Caso de Uso  | CDU 01 - Criar Viagem Personalizada |

#### Cabeçalhos da Requisição

```http
Authorization: Bearer <token>
Content-Type: application/json
```

#### Corpo da Requisição

```json
{
    "nome": string,
    "descricao": string,
    "dias": number,
    "viajantes_adultos": number,
    "viajantes_criancas": number,
    "visibilidade": "PUBLICO" | "PRIVADO",
    "cidade_destino": number,
    "hospedagem": number,
    "transporte": number,
    "alimentacao": number[],
    "lazer": number[]
}
```

### Casos de Teste

#### [Teste API 01 - Criar Viagem com Dados Válidos](./criar_viagem/caso_01.md)
#### [Teste API 02 - Criar Viagem sem Destino](./criar_viagem/caso_02.md)
#### [Teste API 03 - Criar Viagem com Destino Inválido](./criar_viagem/caso_03.md)
#### [Teste API 04 - Criar Viagem com Destino Inexistente](./criar_viagem/caso_04.md)
#### [Teste API 05 - Criar Viagem sem Duração](./criar_viagem/caso_05.md)
#### [Teste API 06 - Criar Viagem com Duração Menor que 1 Dia](./criar_viagem/caso_06.md)
#### [Teste API 07 - Criar Viagem sem Viajantes Adultos](./criar_viagem/caso_07.md)
#### [Teste API 08 - Criar Viagem sem Viajantes Crianças](./criar_viagem/caso_08.md)
#### [Teste API 09 - Criar Viagem com 0 Adultos](./criar_viagem/caso_09.md)
#### [Teste API 10 - Criar Viagem com Crianças Negativas](./criar_viagem/caso_10.md)
#### [Teste API 11 - Criar Viagem sem Serviço de Hospedagem](./criar_viagem/caso_11.md)
#### [Teste API 12 - Criar Viagem sem Serviço de Alimentação](./criar_viagem/caso_12.md)
#### [Teste API 13 - Criar Viagem sem Serviço de Lazer](./criar_viagem/caso_13.md)
#### [Teste API 14 - Criar Viagem sem Serviço de Transporte](./criar_viagem/caso_14.md)
#### [Teste API 15 - Criar Viagem com Serviço de Hospedagem Inválido](./criar_viagem/caso_15.md)
#### [Teste API 16 - Criar Viagem com Serviço de Alimentação Inválido](./criar_viagem/caso_16.md)
#### [Teste API 17 - Criar Viagem com Serviço de Lazer Inválido](./criar_viagem/caso_17.md)
#### [Teste API 18 - Criar Viagem com Serviço de Transporte Inválido](./criar_viagem/caso_18.md)
#### [Teste API 19 - Criar Viagem com Serviço de Hospedagem Inexistente ou Inativo](./criar_viagem/caso_19.md)
#### [Teste API 20 - Criar Viagem com Serviço de Alimentação Inexistente ou Inativo](./criar_viagem/caso_20.md)
#### [Teste API 21 - Criar Viagem com Serviço de Lazer Inexistente ou Inativo](./criar_viagem/caso_21.md)
#### [Teste API 22 - Criar Viagem com Serviço de Transporte Inexistente ou Inativo](./criar_viagem/caso_22.md)
#### [Teste API 23 - Criar Viagem sem Nome](./criar_viagem/caso_23.md)
#### [Teste API 24 - Criar Viagem com Nome com Menos que 5 Caracteres](./criar_viagem/caso_24.md)
#### [Teste API 25 - Criar Viagem com Nome com Mais que 150 Caracteres](./criar_viagem/caso_25.md)
#### [Teste API 26 - Criar Viagem sem Descrição](./criar_viagem/caso_26.md)
#### [Teste API 27 - Criar Viagem com Descrição com Menos que 10 Caracteres](./criar_viagem/caso_27.md)
#### [Teste API 28 - Criar Viagem com Descrição com Mais que 500 Caracteres](./criar_viagem/caso_28.md)
#### [Teste API 29 - Criar Viagem sem Visibilidade](./criar_viagem/caso_29.md)
#### [Teste API 30 - Criar Viagem com Visibilidade Inválida](./criar_viagem/caso_30.md)
