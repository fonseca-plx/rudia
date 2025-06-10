# Modelo de Dados

## Diagrama ER

![Diagrama ER - Rudiá](diagrama_er_rudia_2.0.png)

### [Documento Drawio - Diagrama ER - Rudiá](diagrama_er_rudia_2.0.drawio)

## Modelo Relacional

> Texto e imagem do Modelo Relacional...

## Dicionário de Dados

--- 
**Tabela** : Usuario

**Descrição** : Informações gerais de usuário

**Observações** : Atributos que pertencem a Parceiros e Rudieros

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | identificador | integer | - | &#9744;  | &#9745; | &#9744; | &#9744; | &#9744; | - | - | 
| username | nome do usuário para o sistema | varchar | - | &#9744;  | &#9744; | &#9744; | &#9745; | &#9744; | - | - | 
| nome | nome público do usuário | varchar | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - | 
| email | endereço eletrônico do usuário | varchar | - | &#9744;  | &#9744; | &#9744; | &#9745; | &#9744; | - | - | 
| senha | senha de acesso à conta do usuário | varchar | - | &#9744;  | &#9744; | &#9744; | &#9745; | &#9744; | - | - | 
| telefone | número de contato do usuário | varchar | - | &#9744;  | &#9744; | &#9744; | &#9745; | &#9744; | - | - | 

--- 
**Tabela** : Rudiero

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | identificador | integer | - | &#9744;  | &#9745; | &#9744; | &#9744; | &#9744; | - | - |

--- 
**Tabela** : Parceiro

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| [nome da coluna] | [descrição da coluna] | [tipo_de_dado] | - | &#9745;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |

--- 
**Tabela** : Serviço

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | identificador | integer | - | &#9744;  | &#9745; | &#9744; | &#9744; | &#9744; | - | - |
| CNPJ | numero do CNPJ | varchar | 14 | &#9744;  | &#9744; | &#9744; | &#9745; | &#9744; | - | - |
| nome | nome público do serviço | varchar | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| descricao | descrição do serviço | varchar | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| endereco | logradouro do serviço | varchar | - | &#9744;  | &#9744; | &#9744; | &#9745; | &#9744; | - | - |
| CEP | número do CEP do serviço | integer | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| numero_pessoa | quantidade de pessoas suportadas | integer | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| codigo | código de busca do serviço | integer | - | &#9744;  | &#9744; | &#9744; | &#9745; | &#9744; | - | - |
| nome_categoria | categoria pertencente | varchar | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
--- 
**Tabela** : Categoria

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | identificador | integer | - | &#9744;  | &#9745; | &#9744; | &#9744; | &#9744; | - | - |
| nome | nome da categoria do serviço | varchar | - | &#9744;  | &#9744; | &#9744; | &#9745; | &#9744; | - | - |
| descricao | descrição da categoria do serviço | texto | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |

--- 
**Tabela** : Tag

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | identificador | integer | - | &#9744;  | &#9745; | &#9744; | &#9744; | &#9744; | - | - |
| nome | nome da tag | varchar | - | &#9744;  | &#9744; | &#9744; | &#9745; | &#9744; | - | - |
| descricao | descrição da tag | texto | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| nome_categoria | - | varchar | - | &#9744;  | &#9745; | &#9745; | &#9744; | &#9744; | - | - |

--- 
**Tabela** : Horário

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | identificador | integer | - | &#9744;  | &#9745; | &#9744; | &#9744; | &#9744; | - | - |

--- 
**Tabela** : Roteiro

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | identificador | integer | - | &#9744;  | &#9745; | &#9744; | &#9744; | &#9744; | - | - |

--- 
