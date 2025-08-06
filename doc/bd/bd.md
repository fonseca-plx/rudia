# Modelo de Dados

## Diagrama ER

![Diagrama ER - Rudiá](diagrama_er_rudia_2.5.png)

### [Documento Drawio - Diagrama ER - Rudiá](diagrama_er_rudia_2.5.drawio)

## Modelo Relacional

![Diagrama Relacional - Rudiá](diagrama_relacional_rudia_2.5.png)

### [Documento Drawio - Diagrama Relacional - Rudiá](diagrama_relacional_rudia_2.5.drawio)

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
| senha | senha de acesso à conta do usuário | varchar | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - | 
| telefone | número de contato do usuário | varchar | - | &#9744;  | &#9744; | &#9744; | &#9745; | &#9744; | - | - | 

--- 
**Tabela** : Rudiero

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id_usuario | id do usuário | integer | - | &#9744; | &#9745; | &#9745; | &#9744; | &#9744; | - | - |
| sexo | sexo do usuário | varchar | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |

--- 
**Tabela** : Parceiro

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id_usuario | id do usuário | integer | - | &#9744; | &#9745; | &#9745; | &#9744; | &#9744; | - | - |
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
| numero_pessoas | quantidade de pessoas suportadas | integer | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| codigo | código de busca do serviço | integer | - | &#9744;  | &#9744; | &#9744; | &#9745; | &#9744; | - | - |
| preco_minimo | preco minimo do orcamento | integer | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| preco_maximo | preco maximo do orcamento | integer | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| id_parceiro | identificador do parceiro | integer | - | &#9744;  | &#9744; | &#9745; | &#9745; | &#9744; | - | - |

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
| descricao | descrição da tag | varchar | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| id_categoria | id da categoria pertencente | integer | - | &#9744; | &#9745; | &#9745; | &#9744; | &#9744; | - | - |

--- 
**Tabela** : Horário

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | identificador | integer | - | &#9744;  | &#9745; | &#9744; | &#9744; | &#9744; | - | - |
| hora_inicio | hora do inicio de atividade no dia | integer | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| hora_fim | hora do fim de atividade no dia | integer | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| dia_semana | dia de atividade do serviço | varchar | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| id_servico | id do serviço denunciado | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |

--- 
**Tabela** : Roteiro

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | identificador | integer | - | &#9744; | &#9745; | &#9744; | &#9744; | &#9744; | - | - |
| nome | título do roteiro | varchar | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| descricao | descrição do roteiro | varchar | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| orcamento | margem de orcamento previsto do roteiro | integer | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| numero_pessoas | quantidade de pessoas que antende | integer | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| data_criacao | data de criação do roteiro | timestamp | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| id_rudiero | id do rudiero criador | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |
| id_localidade | id do local do Roteiro | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |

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
| id_servico | id do serviço | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |
| id_tag | id da tag | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |
| id_nome_categoria | id do nome da categoria | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |

---
**Tabela** : Servico_roteiro

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id_servico | id do serviço | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |
| id_roteiro | id do roteiro | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |

---
**Tabela** : Localidade

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | identificador | integer | - | &#9744; | &#9745; | &#9744; | &#9744; | &#9744; | - | - |
| nome | nome da localidade | varchar | - | &#9744;  | &#9744; | &#9744; | &#9745; | &#9744; | - | - |
| descricao | descricão da localidade | varchar | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| id_cidade_estado | id de cidade_estado | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |

---
**Tabela** : Denuncia_publicacao

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| status | estado atual do processo | varchar | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| descricao | descricao da denúncia | varchar | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| data_criacao | data da denúncia | timestamp | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| id_denunciante | id do usuário denunciante | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |
| id_publicacao | id da publicação denunciada | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |

---
**Tabela** : Denuncia_servico

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| status | estado atual do processo | varchar | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| descricao | descricao da denúncia | varchar | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| data_criacao | data da denúncia | timestamp | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| id_denunciante | id do usuário denunciante | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |
| id_servico | id do serviço denunciado | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |

---
**Tabela** : Denuncia_comentario

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| status | estado atual do processo | varchar | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| descricao | descricao da denúncia | varchar | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| data_criacao | data da denúncia | timestamp | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| id_denunciante | id do usuário denunciante | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |
| id_comentario | id do comentário denunciado | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |

---
**Tabela** : Denuncia_usuario

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| status | estado atual do processo | varchar | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| descricao | descricao da denúncia | varchar | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| data_criacao | data da denúncia | timestamp | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| id_denunciante | id do usuário denunciante | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |
| id_denunciado | id do usuário denunciado | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |

---
**Tabela** : Comentario

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | id do comentário | integer | - | &#9744; | &#9745; | &#9744; | &#9744; | &#9744; | - | - |
| conteudo | texto do comentário | varchar | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| numero_curtidas | quantidade de curtidas | integer | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | 0 | - |
| numero_descurtidas | quantidade de descurtidas | integer | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | 0 | - |
| data_criacao | data da denúncia | timestamp | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| id_publicacao | id da publicação denunciada | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |

---
**Tabela** : Publicacao

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | id do comentário | integer | - | &#9744; | &#9745; | &#9744; | &#9744; | &#9744; | - | - |
| titulo | titulo da publicação | varchar | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| conteudo | texto do comentário | varchar | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| numero_curtidas | quantidade de curtidas | integer | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | 0 | - |
| numero_descurtidas | quantidade de descurtidas | integer | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | 0 | - |
| numero_comentarios | quantidade de comentários | integer | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | 0 | - |
| data_criacao | data da denúncia | timestamp | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | - | - |

---
**Tabela** : Avaliacao_roteiro

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| nota | quantidade de estrelas avaliadas | integer | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| descricao | descricao da avaliação | varchar | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| data_criacao | data da denúncia | timestamp | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| id_rudiero | id do rudiero | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |
| id_roteiro | id do roteiro avaliado | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |

---
**Tabela** : Avaliacao_servico

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| nota | quantidade de estrelas avaliadas | integer | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| descricao | descricao da avaliação | varchar | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| data_criacao | data da denúncia | timestamp | - | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | - | - |
| id_rudiero | id do rudiero | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |
| id_servico | id do serviço avaliado | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |

---
**Tabela** : Publicacao_servico

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id_publicacao | id da publicação | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |
| id_servico | id do serviço | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |

---
**Tabela** : Publicacao_roteiro

**Descrição** : ...

**Observações** : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id_publicacao | id da publicação | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |
| id_roteiro | id do roteiro | integer | - | &#9744; | &#9744; | &#9745; | &#9745; | &#9744; | - | - |

---

**Tabela** : Administrador

**Descrição** : Informações gerais de usuário

**Observações** : Atributos que pertencem a Parceiros e Rudieros

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | identificador | integer | - | &#9744;  | &#9745; | &#9744; | &#9744; | &#9744; | - | - | 
| username | nome do administrador para o sistema | varchar | - | &#9744;  | &#9744; | &#9744; | &#9745; | &#9744; | - | - | 
| nome | nome do administrador | varchar | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - | 
| email | endereço eletrônico do administrador | varchar | - | &#9744;  | &#9744; | &#9744; | &#9745; | &#9744; | - | - | 
| senha | senha de acesso à conta do administrador | varchar | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - | 
| telefone | número de contato do administrador | varchar | - | &#9744;  | &#9744; | &#9744; | &#9745; | &#9744; | - | - | 
| sexo | sexo do administrador | varchar | - | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | - | - | 

--- 
