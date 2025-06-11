# Modelo de Dados

## Diagrama ER

![Diagrama ER - Rudiá](diagrama_er_rudia_2.0.png)

### [Documento Drawio - Diagrama ER - Rudiá](diagrama_er_rudia_2.0.drawio)

## Modelo Relacional

> Texto e imagem do Modelo Relacional...

## Dicionário de Dados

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
| id | identificador | integer | - | &#9744;  | &#9745; | &#9744; | &#9745; | &#9744; | - | - |
| username | nome do usuário para o sistema | varchar | - | &#9744;  | &#9744; | &#9745; | &#9745; | &#9744; | - | - | 
| sexo | sexo do usuário | varchar | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |

--- 
**Tabela** : Parceiro

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | identificador | integer | - | &#9744;  | &#9745; | &#9744; | &#9745; | &#9744; | - | - |
| username | nome do usuário para o sistema | varchar | - | &#9744;  | &#9744; | &#9745; | &#9745; | &#9744; | - | - | 
| id_cidade_estado | identificador de localização | integer | - | &#9744;  | &#9744; | &#9745; | &#9745; | &#9744; | - | - |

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
| username_parceiro | username do responsável cadastrado | varchar | - | &#9744;  | &#9744; | &#9745; | &#9745; | &#9744; | - | - |
| preco_minimo | preco minimo do orcamento | integer | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| preco_maximo | preco maximo do orcamento | integer | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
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
| hora_inicio | hora do inicio de atividade no dia | integer | - | &#9745;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| hora_fim | hora do fim de atividade no dia | integer | - | &#9745;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| dia_semana | dia de atividade do serviço | varchar | - | &#9745  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| CNPJ_servico | CNPJ do serviço | varchar | 14 | &#9744;  | &#9744; | &#9745; | &#9745; | &#9744; | - | - |

--- 
**Tabela** : Roteiro

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | identificador | integer | - | &#9744; | &#9745; | &#9744; | &#9744; | &#9744; | - | - |
| numero_pessoas | quantidade de pessoas que antende | integer | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| data_criacao | data de criação do roteiro | timestamp | - | &#9744; | &#9745; | &#9744; | &#9744; | &#9744; | - | - |
| nome | título do roteiro | varchar | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| descricao | descrição do roteiro | varchar | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| orcamento | margem de orcamento previsto do roteiro | integer | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| username_rudiero | nome de usuário do Rudiero criador | varchar | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |
| nome_localidade | nome do local do Roteiro | varchar | - | &#9744; | &#9744; | &#975; | &#9744; | &#9744; | - | - |

--- 
**Tabela** : Cidade_estado

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | identificador | integer | - | &#9744; | &#9745; | &#9744; | &#9745; | &#9744; | - | - |
| cidade | nome da cidade | varchar | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| estado | nome do estado | varchar | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | - | - |

---
**Tabela** : Tag_servico

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | identificador | integer | - | &#9744; | &#9745; | &#9744; | &#9745; | &#9744; | - | - |
| CNPJ_servico | CNPJ do serviço | varchar | 14 | &#9744;  | &#9744; | &#9745; | &#9745; | &#9744; | - | - |
| nome_tag | nome da tag | varchar | - | &#9744; | &#9744; | &#9745; | &#9744; | &#9744; | - | - |
| nome_categoria | nome da categoria pertencente | varchar | - | &#9744; | &#9744; | &#9745; | &#9744; | &#9744; | - | - |

---
**Tabela** : Servico_roteiro

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | identificador | integer | - | &#9744; | &#9745; | &#9744; | &#9745; | &#9744; | - | - |
| CNPJ_servico | CNPJ do serviço | varchar | 14 | &#9744;  | &#9744; | &#9745; | &#9745; | &#9744; | - | - |
| id_roteiro | id do roteiro atrelado | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |

---
**Tabela** : Localidade

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | identificador | integer | - | &#9744; | &#9745; | &#9744; | &#9745; | &#9744; | - | - |
| nome | nome da localidade | varchar | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| descricao | descricão da localidade | varchar | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| id_cidade_estado | id de cidade_estado | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |

--- 
