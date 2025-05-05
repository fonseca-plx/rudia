# Documento de Visão

## Histórico de Revisões

| Data                | Versão              | Descrição           | Autores             |
| :-----------------: | :-----------------: | :-----------------: | :-----------------: |
| 26/04/2025 | 1.0 | Versão inicial |  João Vitor Bezerra e Pedro Lucas Xavier |


## 1. Objetivo do projeto

O Rudiá é um roteirizador de viagens turísticas, o qual abrange toda a área do Rio Grande do Norte. Seu objetivo é fornecer um guia virtual para facilitar a tarefa de construir um roteiro, considerando pontos como, por exemplo, transporte, hospedagem, restaurantes e pontos turísticos. A aplicação visa a usabilidade descomplicada, tornando fácil uma tarefa díficil.

## 2. Descrição do problema

|                         |     |
| ----------------------- | --- |
| **Problema**            | ... |
| **Afeta**               | ... |  
| **Impacta**             | ... |
| **Solução**             | ... | 

## 3. Descrição dos usuários 

| Nome                |  Descrição          | Responsabilidade    |
| -----------------   | -----------------   | -----------------   |
| 🔍 Visitante | Usuário de acesso primário à aplicação | Acesso limitado à aplicação podendo visualizar o feed com as principais postagens da comunidade, o catálogo de descobertas de atrações para viagem e realizar busca das informações sobre as etapas do roteiro de viagem podendo cria um **Roteiro Rápido** e um **Roteiro Completo** sem a opção de salvamento |
| 👤 Membro | Usuário que possui uma sessão com acesso completo à parte da aplicação para usuários padrão | Acesso completo à parte da aplicação para usuários padrão podendo visualizar o feed com as postagens da comunidade e interagir com os membros fazendo ou comentando nas postagens, também visualizar o catálogo de descobertas de atrações para as viagens, realizar a busca das informações sobre as etapas do roteiro de viagem além de conseguir criar **Roteiros Rápidos** e **Roteiros Completos** com a opção de salvamento, poder fazer uma avaliação completo sobre a experiência na aplicação e nos seus roteiros de viagens e ter acesso a personalização e dados do seu perfil com suas preferências na aplicação |
| 🤝 Parceiro | Usuário que possui uma sessão com acesso completo à parte da aplicação para usuários parceiros | Acesso completo à parte da aplicação para usuários parceiro podendo fazer o cadastro de seus estabelecimentos ou seus serviços para serem visualizados na aplicação de usuário padrão, além do acesso as postagens e avaliações UX feitas pelos usuários sobre seus estabelecimentos e seus serviços. |
| 🛠️ Administrador | Usuário que administra as partes da aplicação | Responsável por atualizar e cadastrar as informações do conteúdo de viagem, como localidades e serviços, e também monitorar as publicações e avaliações feitas pelos usuários |

## 4. Descrição do ambiente dos usuários

A aplicação está inserida no contexto cotidiano onde os usuários utilizam de seus aparelhos desktop, notebook ou celular com acesso à rede para pesquisar e planejar uma viagem. Normalmente, os usuários encontram-se dispersos e frustados devido as diversas partes de uma viagem que devem ser organizadas, como hospedagem, transporte, lazer e alimentação, e que dependem de mais de uma aplicação para fazer a filtragem de todas as informações disponiveis para cada uma delas. Com isso, a aplicação deve unir todos as partes da viagem criando um roteiro sendo possivel filtra todas as informações disponibilizando várias possibilidades de planejamento aos usuários.

Por outro lado, os usuários parceiros que são pequenos, médios e grandes empreendedores que disponibilizam de serviços e estabelecimentos fazem divulgações em aplicações diversas e padronizada para um tipo especifico de serviço sem ligação com as demais etapas importantes de uma viagem.

## 5. Principais necessidades dos usuários

Texto...

## 6. Alternativas concorrentes

Texto...

## 7. Visão geral do produto

Texto...

## 8. Requisitos funcionais

| Código              | Nome                | Descrição           | Prioridade          |
| :-----------------: | :-----------------: | :-----------------: | :-----------------: |
| F01 | Sistema de Cadastro de Usuário | Sistema de cadastro e login usando nome de usuário (username) e senha | Alta |
| F02 | Criaçao de Roteiros Rápidos | Algoritmo de construção de roteiros baseado em perguntas sobre as etapas da viagem | Alta |
| F03 | Criação de Roteiros Completos | Escolhas feitas pelo usuário de cada etapa da viagem baseada em filtros aplicados | Alta |
| F04 | Filtro e Ordenação | Permitir o usuário a filtragem e a organização na busca das informações fornecidas na aplicação | Alta |
| F05 | Sistema de Mídia Social | Permitir o usuário compartilhar fotos e comentários de suas experiências de viagem e interagir com outros usuários da comunidade | Alta |
| F06 | Sistema de Denuncia | Os usuários podem fazer denuncias sobre as postagens feitas por outros usuários com conteúdo nocivo | Alta |
| F07 | Catálogo de Fotos | Permitir o usuário descobrir novas localidades por meio de um album de fotos com pequenas descrições sobre os locais | Média |
| F08 | Sistema de Avaliação de UX | Sistema que permita o usuário avaliar a experiência de seus roteiros de maneira singular ou completa e também fazer denuncias sobre os serviços | Alta |
| F09 | Fechamento de Serviços pela Aplicação | Fazer a conexão direta entre os serviços de terceiros informados na aplicação e o usuário | Média |
| F10 | Cadastro de Clientes Parceiros | Permitir clientes cadastrarem seus serviços e estabelcimento no site | Média |
| F11 | Personalização de Perfil | Permitir o usuário logado de definir suas preferencias das informações fornecidas pela aplicação | Alta |
| F12 | Destaque Cultural | Usa cards de destaque para rotas turísticas que exploram aspectos históricos e culturais, como também a culinária do Rio Grande do Norte | Média |
| F13 | - | - | - |  

## 9. Requisitos não-funcionais

| Código              |  Nome               |          Descrição  |  Categoria          |  Classificação      |
| :-----------------: | :-----------------: | :-----------------: | :-----------------: | :-----------------: |
| NF01 | Criptografia de Dados | Os dados sensíveis do usuário na aplicação devem ser criptografados usando como base a Lei de Proteção de Dados (LPD) | Segurança | Obrigatório |
| NF02 | Responsividade da Aplicação | A aplicação deve ser compativel com os dispositivos moveis | Compatibilidade | Obrigatório |
| NF03 | Analise de Postagens | Remoção de postagens feitas pelos usuários que possuem conteúdo nocivo | Segurança | Obrigatório |
| NF04 | Criação de Sessões | Criação de sessões para salvamento de dados de perfil do usuário | - | Obrigatório |
| NF05 | Modo Offline | Permitir o usuário obter informações específicas do roteiro de viagem sem a necessidade de conexão a internet | - | Obrigatório |
| NF06 | Compartilhamento de Localização | Permitir acesso pela aplicação à localização em tempo real do usuário | Segurança | Obrigatório |
| NF07 | - | - | - | - | 
