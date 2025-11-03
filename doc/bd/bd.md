# Modelo de Dados

## Diagrama ER

![Diagrama ER - Rudiá](diagrama_er_rudia_2.5.png)

### [Documento Drawio - Diagrama ER - Rudiá](diagrama_er_rudia_2.5.drawio)

## Modelo Relacional

![Diagrama Relacional - Rudiá](diagrama_relacional_rudia_2.5.png)

### [Documento Drawio - Diagrama Relacional - Rudiá](diagrama_relacional_rudia_2.5.drawio)

## 📋 Dicionário de Dados

### **Tabela** : Usuario

### **Descrição** : Tabela contendo os dados comuns aos usuários do sistema

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Constraints | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | Identificador | INTEGER | - | ❌ | ✅ | ❌ | ✅ | ✅ | - | - | 
| username | Nome do usuário no sistema | VARCHAR | 150 | ❌ | ❌ | ❌ | ✅ | ❌ | - | - |
| nome | Nome completo do usuário | VARCHAR | 255 | ❌ | ❌ | ❌ | ❌ | ❌ | - | - |
| email | Endereço de e-mail do usuário | VARCHAR | 254 | ❌ | ❌ | ❌ | ✅ | ❌ | - | - |
| senha | Senha criptografada do usuário | VARCHAR | 128 | ❌ | ❌ | ❌ | ❌ | ❌ | - | - |
| telefone | Número de telefone do usuário | CHAR | 15 | ✅ | ❌ | ❌ | ✅ | ❌ | - | - |
| foto_perfil | Caminho (PATH) da foto de perfil do usuário | VARCHAR | 255 | ✅ | ❌ | ❌ | ❌ | ❌ | - | - |
| url_instagram | URL do perfil do Instagram do usuário | VARCHAR | 255 | ✅ | ❌ | ❌ | ✅ | ❌ | - | - |
| url_facebook | URL do perfil do Facebook do usuário | VARCHAR | 255 | ✅ | ❌ | ❌ | ✅ | ❌ | - | - |
| url_X | URL do perfil do X (Twitter) do usuário | VARCHAR | 255 | ✅ | ❌ | ❌ | ✅ | ❌ | - | - |
| url_tiktok | URL do perfil do TikTok do usuário | VARCHAR | 255 | ✅ | ❌ | ❌ | ✅ | ❌ | - | - |

<br>

### **Tabela** : Rudiero

### **Descrição** : Tabela contendo os dados específicos dos usuários do tipo **Rudiero**

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Constraints |
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id_usuario | Identificador | INTEGER | - | ❌ | ✅ | ✅ | ✅ | ❌ | - | - |
| ativo | Indica se a conta do rudiero está ativo no sistema | BOOLEAN | - | ❌ | ❌ | ❌ | ❌ | ❌ | FALSE | - |
| data_nascimento | Data de nascimento do Rudiero | DATE | - | ❌ | ❌ | ❌ | ❌ | ❌ | - | CHECK(data_nascimento <= CURRENT_DATE - INTERVAL '18 years') |
| genero | Gênero do Rudiero | CHAR | 1 | ✅ | ❌ | ❌ | ❌ | ❌ | N | - |

<br>

### **Tabela** : Parceiro

### **Descrição** : Tabela contendo os dados específicos dos usuários do tipo **Parceiro**

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Constraints |
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id_usuario | Identificador | INTEGER | - | ❌ | ✅ | ✅ | ✅ | ❌ | - | - |
| cnpj | CNPJ do parceiro que oferece os serviços | CHAR | 14 | ❌ | ❌ | ❌ | ✅ | ❌ | - | - |
| ativo | Indica se a conta do parceiro está ativo no sistema | BOOLEAN | - | ❌ | ❌ | ❌ | ❌ | ❌ | FALSE | - |
| data_admissao | Data e hora da admissão do parceiro | TIMESTAMP | - | ✅ | ❌ | ❌ | ❌ | ❌ | NULL | - |

<br>

### **Tabela** : AnalisePropostaParceria

### **Descrição** : Tabela contendo as análises das propostas de parceria dos usuários do tipo **Parceiro**

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Constraints |
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | Identificador | INTEGER | - | ❌ | ✅ | ❌ | ✅ | ✅ | - | - |
| observacao_analise | Observação feita pelo Moderador na análise da proposta de parceria | TEXT | - | ✅ | ❌ | ❌ | ❌ | ❌ | - | - |
| status_proposta | Status da proposta de parceria analisada | CHAR | 2 | ❌ | ❌ | ❌ | ❌ | ❌ | EA | CHECK(status_proposta IN ('EA', 'AP', 'RP')) |
| data_analise | Data e hora da análise da proposta de parceria | TIMESTAMP | - | ❌ | ❌ | ❌ | ❌ | ❌ | CURRENT_TIMESTAMP | - |
| id_parceiro | Identificador do parceiro que fez a proposta de parceria | INTEGER | - | ❌ | ❌ | ✅ | ❌ | ❌ | - | - |

<br>

### **Tabela** : Moderador

### **Descrição** : Tabela contendo os dados específicos dos usuários do tipo **Moderador**

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Constraints |
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id_usuario | Identificador | INTEGER | - | ❌ | ✅ | ✅ | ✅ | ❌ | - | - |
| data_nascimento | Data de nascimento do Moderador | DATE | - | ❌ | ❌ | ❌ | ❌ | ❌ | - | CHECK(data_nascimento <= CURRENT_DATE - INTERVAL '18 years') |
| genero | Gênero do Moderador | CHAR | 1 | ✅ | ❌ | ❌ | ❌ | ❌ | N | CHECK (genero IN ('M','F','O','N')) |

<br>

### **Tabela** : Administrador

### **Descrição** : Tabela contendo os dados do gerente do sistema

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Constraints |
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id_usuario | Identificador | INTEGER | - | ❌ | ✅ | ✅ | ✅ | ❌ | - | - |

<br>

### **Tabela** : Servico

### **Descrição** : Tabela contendo os dados dos serviços oferecidos pelos **Parceiros**

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Constraints |
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | Identificador | INTEGER | - | ❌ | ✅ | ❌ | ✅ | ✅ | - | - |
| nome | Nome do serviço | VARCHAR | 255 | ❌ | ❌ | ❌ | ❌ | ❌ | - | UNIQUE(nome, id_parceiro) |
| descricao | Descrição detalhada do serviço | TEXT | - | ❌ | ❌ | ❌ | ❌ | ❌ | - | - |
| capacidade_maxima | Capacidade máxima de pessoas para o serviço | INTEGER | - | ✅ | ❌ | ❌ | ❌ | ❌ | - | CHECK(capacidade_maxima > 0) |
| preco_minimo | Preço mínimo do serviço | DECIMAL | - | ❌ | ❌ | ❌ | ❌ | ❌ | - | CHECK(preco_minimo >= 0) |
| preco_maximo | Preço máximo do serviço | DECIMAL | - | ❌ | ❌ | ❌ | ❌ | ❌ | - | CHECK(preco_maximo >= preco_minimo) |
| ativo | Indica se o serviço está ativo no sistema | BOOLEAN | - | ❌ | ❌ | ❌ | ❌ | ❌ | FALSE | - |
| imagem_capa | Caminho (PATH) da foto de capa do serviço | VARCHAR | 255 | ❌ | ❌ | ❌ | ❌ | ❌ | - | - |
| data_admissao | Data e hora da admissão do serviço | TIMESTAMP | - | ✅ | ❌ | ❌ | ❌ | ❌ | NULL | - |
| data_atualizacao | Data e hora da última atualização do serviço | TIMESTAMP | - | ❌ | ❌ | ❌ | ❌ | ❌ | CURRENT_TIMESTAMP | - |
| id_parceiro | Identificador do parceiro que oferece o serviço | INTEGER | - | ❌ | ❌ | ✅ | ❌ | ❌ | - | - |
| id_categoria | Identificador da categoria do serviço | INTEGER | - | ❌ | ❌ | ✅ | ❌ | ❌ | - | - |
| id_cidade | Identificador da cidade onde o serviço é oferecido | INTEGER | - | ❌ | ❌ | ✅ | ❌ | ❌ | - | - |
| id_endereco | Identificador do endereço do serviço | INTEGER | - | ❌ | ❌ | ✅ | ❌ | ❌ | - | - |

<br>

### **Tabela** : HorarioFuncionamento

### **Descrição** : Tabela contendo os horários de funcionamento dos serviços oferecidos pelos **Parceiros**

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Constraints |
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | Identificador | INTEGER | - | ❌ | ✅ | ❌ | ✅ | ✅ | - | - |
| hora_abertura | Horário de abertura do serviço | TIME | - | ❌ | ❌ | ❌ | ❌ | ❌ | - | - |
| hora_fechamento | Horário de fechamento do serviço | TIME | - | ❌ | ❌ | ❌ | ❌ | ❌ | - | CHECK(hora_fechamento > hora_abertura) |
| dia_semana | Dia da semana com horário de funcionamento | CHAR | 3 | ❌ | ❌ | ❌ | ❌ | ❌ | - | CHECK(dia_semana IN ('DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB')) |
| id_servico | Identificador do serviço | INTEGER | - | ❌ | ❌ | ✅ | ❌ | ❌ | - | - |

<br>

### **Tabela** : ImagemServico

### **Descrição** : Tabela contendo as imagens adicionais dos serviços oferecidos pelos **Parceiros**

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Constraints |
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | Identificador | INTEGER | - | ❌ | ✅ | ❌ | ✅ | ✅ | - | - |
| caminho_imagem | Caminho (PATH) da imagem do serviço | VARCHAR | 255 | ❌ | ❌ | ❌ | ❌ | ❌ | - | - |
| data_inclusao | Data e hora da inclusão da imagem | TIMESTAMP | - | ❌ | ❌ | ❌ | ❌ | ❌ | CURRENT_TIMESTAMP | - |
| id_servico | Identificador do serviço | INTEGER | - | ❌ | ❌ | ✅ | ❌ | ❌ | - | - |

<br>

### **Tabela** : Endereco

### **Descrição** : Tabela contendo o endereço dos serviços oferecidos pelos **Parceiros**

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Constraints |
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | Identificador | INTEGER | - | ❌ | ✅ | ❌ | ✅ | ✅ | - | - |
| cep | Código postal (CEP) do endereço | CHAR | 8 | ❌ | ❌ | ❌ | ❌ | ❌ | - | - |
| logradouro | Logradouro do endereço | VARCHAR | 255 | ❌ | ❌ | ❌ | ❌ | ❌ | - | UNIQUE(logradouro, numero) |
| numero | Número do endereço | VARCHAR | 10 | ❌ | ❌ | ❌ | ❌ | ❌ | - | - |
| complemento | Complemento do endereço | VARCHAR | 255 | ✅ | ❌ | ❌ | ❌ | ❌ | - | - |

<br>

### **Tabela** : Categoria

### **Descrição** : Tabela contendo as categorias dos serviços oferecidos pelos **Parceiros**

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Constraints |
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | Identificador | INTEGER | - | ❌ | ✅ | ❌ | ✅ | ✅ | - | - |
| nome | Nome da categoria | VARCHAR | 100 | ❌ | ❌ | ❌ | ✅ | ❌ | - | - |

<br>

### **Tabela** : Tag

### **Descrição** : Tabela contendo as tags das categorias dos serviços oferecidos pelos **Parceiros**

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Constraints |
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | Identificador | INTEGER | - | ❌ | ✅ | ❌ | ✅ | ✅ | - | - |
| nome | Nome da tag | VARCHAR | 50 | ❌ | ❌ | ❌ | ❌ | ❌ | - | UNIQUE(nome, id_categoria) |
| descricao | Descrição da tag | VARCHAR | 255 | ❌ | ❌ | ❌ | ❌ | ❌ | - | - |
| id_categoria | Identificador da categoria associada à tag | INTEGER | - | ❌ | ❌ | ✅ | ❌ | ❌ | - | - |

<br>

### **Tabela** : TagServico

### **Descrição** : Tabela associativa entre tags e serviços

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Constraints |
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | Identificador | INTEGER | - | ❌ | ✅ | ❌ | ✅ | ✅ | - | - |
| id_tag | Identificador da tag | INTEGER | - | ❌ | ❌ | ✅ | ❌ | ❌ | - | - |
| id_servico | Identificador do serviço | INTEGER | - | ❌ | ❌ | ✅ | ❌ | ❌ | - | - |

<br>

### **Tabela** : Cidade

### **Descrição** : Tabela contendo as cidades onde os serviços são oferecidos e onde os roteiros são destinados

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Constraints |
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | Identificador | INTEGER | - | ❌ | ✅ | ❌ | ✅ | ✅ | - | - |
| nome | Nome da cidade | VARCHAR | 100 | ❌ | ❌ | ❌ | ❌ | ❌ | - | UNIQUE(nome, id_estado) |
| id_estado | Identificador do estado onde a cidade está localizada | INTEGER | - | ❌ | ❌ | ✅ | ❌ | ❌ | - | - |

<br>

### **Tabela** : Estado

### **Descrição** : Tabela contendo os estados onde as cidades estão localizadas

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Constraints |
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | Identificador | INTEGER | - | ❌ | ✅ | ❌ | ✅ | ✅ | - | - |
| nome | Nome do estado | VARCHAR | 50 | ❌ | ❌ | ❌ | ✅ | ❌ | - | - |
| sigla | Sigla do estado | CHAR | 2 | ❌ | ❌ | ❌ | ✅ | ❌ | - | - |

<br>

### **Tabela** : ImagemCidade

### **Descrição** : Tabela contendo imagens adicionais das cidades

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Constraints |
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | Identificador | INTEGER | - | ❌ | ✅ | ❌ | ✅ | ✅ | - | - |
| caminho_imagem | Caminho (PATH) da imagem da cidade | VARCHAR | 255 | ❌ | ❌ | ❌ | ❌ | ❌ | - | - |
| data_inclusao | Data e hora da inclusão da imagem | TIMESTAMP | - | ❌ | ❌ | ❌ | ❌ | ❌ | CURRENT_TIMESTAMP | - |
| id_cidade | Identificador da cidade | INTEGER | - | ❌ | ❌ | ✅ | ❌ | ❌ | - | - |

<br>

### **Tabela** : AnalisePropostaServico

### **Descrição** : Tabela contendo as análises das propostas de serviços dos usuários do tipo **Parceiro**

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Constraints |
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | Identificador | INTEGER | - | ❌ | ✅ | ❌ | ✅ | ✅ | - | - |
| observacao_analise | Observação feita pelo Moderador na análise da proposta de serviço | TEXT | - | ✅ | ❌ | ❌ | ❌ | ❌ | - | - |
| status_proposta | Status da proposta de serviço analisada | CHAR | 2 | ❌ | ❌ | ❌ | ❌ | ❌ | EA | CHECK(status_proposta IN ('EA', 'AP', 'RP')) |
| data_analise | Data e hora da análise da proposta de serviço | TIMESTAMP | - | ❌ | ❌ | ❌ | ❌ | ❌ | CURRENT_TIMESTAMP | - |
| id_servico | Identificador do serviço que foi proposto | INTEGER | - | ❌ | ❌ | ✅ | ❌ | ❌ | - | - |

<br>

### **Tabela** : AvaliacaoServico

### **Descrição** : Tabela Intermediaria que guarda as informaçoes das avalicações dos serviços feitas pelos **Rudieros**

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Constraints |
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | Identificador | INTEGER | - | ❌ | ✅ | ❌ | ✅ | ✅ | - | - |
| nota | Identificador | DECIMAL | - | ❌ | ❌ | ❌ | ❌ | ❌ | - | CHECK(nota > 0) |
| comentario | Comentário da avaliação feita pelo Rudiero sobre o serviço | TEXT | - | ✅ | ❌ | ❌ | ❌ | ❌ | - | - |
| data_avaliacao | Data e hora da avalicao do serviço | TIMESTAMP | - | ❌ | ❌ | ❌ | ❌ | ❌ | CURRENT_TIMESTAMP | - |
| id_rudiero | Identificador do Rudiero que avaliou | INTEGER | - | ❌ | ❌ | ✅ | ❌ | ❌ | - | - |
| id_servico | Identificador do serviço avaliado | INTEGER | - | ❌ | ❌ | ✅ | ❌ | ❌ | - | - |

<br>

### **Tabela** : Roteiro

### **Descrição** : Tabela contendo os roteiros de viagem criados pelos usuários do tipo **Rudiero**

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Constraints |
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | Identificador | INTEGER | - | ❌ | ✅ | ❌ | ✅ | ✅ | - | - |
| nome | Nome do roteiro | VARCHAR | 150 | ❌ | ❌ | ❌ | ❌ | ❌ | - | - |
| descricao | Descrição detalhada do roteiro | TEXT | - | ❌ | ❌ | ❌ | ❌ | ❌ | - | - |
| data_partida | Data de partida do roteiro | DATE | - | ❌ | ❌ | ❌ | ❌ | ❌ | - | CHECK(data_partida >= CURRENT_DATE) |
| data_retorno | Data de retorno do roteiro | DATE | - | ❌ | ❌ | ❌ | ❌ | ❌ | - | CHECK(data_retorno > data_partida) |
| orcamento_total | Orçamento total estimado para o roteiro | DECIMAL | - | ❌ | ❌ | ❌ | ❌ | ❌ | - | CHECK(orçamento_total >= 0) |
| viajantes | Número de viajantes no roteiro | INTEGER | - | ❌ | ❌ | ❌ | ❌ | ❌ | 1 | CHECK(viajantes > 0) |
| visibilidade | Define se o roteiro é visivel para outros usuários | VARCHAR | 10 | ❌ | ❌ | ❌ | ❌ | ❌ | PRIVADO | CHECK(visibilidade IN ('PUBLICO', 'PRIVADO')) |
| data_criacao | Data e hora da criação do roteiro | TIMESTAMP | - | ❌ | ❌ | ❌ | ❌ | ❌ | CURRENT_TIMESTAMP | - |
| id_rudiero | Identificador do Rudiero que criou o roteiro | INTEGER | - | ❌ | ❌ | ✅ | ❌ | ❌ | - | - |
| id_cidade_destino | Identificador da cidade destino do roteiro | INTEGER | - | ❌ | ❌ | ✅ | ❌ | ❌ | - | - |

<br>

### **Tabela** : ServicoRoteiro

### **Descrição** : Tabela associativa entre serviços e roteiros

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Constraints |
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | Identificador | INTEGER | - | ❌ | ✅ | ❌ | ✅ | ✅ | - | - |
| id_servico | Identificador do serviço | INTEGER | - | ❌ | ❌ | ✅ | ❌ | ❌ | - | - |
| id_roteiro | Identificador do roteiro | INTEGER | - | ❌ | ❌ | ✅ | ❌ | ❌ | - | - |