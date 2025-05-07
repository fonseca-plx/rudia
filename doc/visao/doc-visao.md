# Documento de Visão

## Histórico de Revisões

| Data                | Versão              | Descrição           | Autores             |
| :-----------------: | :-----------------: | :-----------------: | :-----------------: |
| 26/04/2025          | 1.0                 | Versão inicial      |  João Vitor Bezerra e Pedro Lucas Xavier |


## 1. Objetivo do projeto

O Rudiá é um roteirizador de viagens turísticas, o qual abrange toda a área do Rio Grande do Norte. Seu objetivo é fornecer um guia virtual para facilitar a tarefa de construir um roteiro, considerando pontos como, por exemplo, transporte, hospedagem, restaurantes e pontos turísticos. A aplicação visa a usabilidade descomplicada, tornando fácil uma tarefa díficil.

## 2. Descrição do problema

|     |     |
| --- | --- |
| **Problema**            | Ausência de soluções que proporcionem unidade, autonomia, segurança e organização no planejamento de viagens no estado do Rio Grande do Norte. |
| **Afeta**               | São afetados por esse problema o setor do turismo norte riograndense (turistas, empreendedores e trabalhadores do setor) e, consequentemente, a economia local. |  
| **Impacta**             | Espera-se um aumento na busca por destinos turísticos no estado do Rio Grande do Norte, não somente entre os mais conhecidos e divulgados, mas também entre locais pouco explorados e visitados. |
| **Solução**             | Desenvolver uma aplicação que possibilite ao viajante planejar sua viajem de forma fácil e rápida, fornecendo dicas e sugestões que enriqueçam sua experiência turística, além de conectá-lo a outros viajantes, promovendo o compartilhamento de experiências, engajamento e conexão. |

## 3. Descrição dos usuários 

| Nome                |  Descrição          | Responsabilidade    |
| -----------------   | -----------------   | -----------------   |
| 🔍 Visitante | Usuário de acesso primário à aplicação | Acesso limitado à aplicação podendo visualizar o feed com as principais postagens da comunidade, o catálogo de descobertas de atrações para viagem e realizar busca das informações sobre as etapas do roteiro de viagem podendo cria um **Roteiro Rápido** e um **Roteiro Completo** sem a opção de salvamento |
| 👤 Membro | Usuário que possui uma sessão com acesso completo à parte da aplicação para usuários padrão | Acesso completo à parte da aplicação para usuários padrão podendo visualizar o feed com as postagens da comunidade e interagir com os membros fazendo ou comentando nas postagens, também visualizar o catálogo de descobertas de atrações para as viagens, realizar a busca das informações sobre as etapas do roteiro de viagem além de conseguir criar **Roteiros Rápidos** e **Roteiros Completos** com a opção de salvamento, poder fazer uma avaliação completo sobre a experiência na aplicação e nos seus roteiros de viagens e ter acesso a personalização e dados do seu perfil com suas preferências na aplicação |
| 🤝 Parceiro | Usuário que possui uma sessão com acesso completo à parte da aplicação para usuários parceiros | Acesso completo à parte da aplicação para usuários parceiro podendo fazer o cadastro de seus estabelecimentos ou seus serviços para serem visualizados na aplicação de usuário padrão, além do acesso as postagens e avaliações UX feitas pelos usuários sobre seus estabelecimentos e seus serviços. |
| 🛠️ Administrador | Usuário que administra as partes da aplicação | Responsável por atualizar e cadastrar as informações do conteúdo de viagem das páginas de busca, como localidades e serviços, e também monitorar as publicações e avaliações feitas pelos usuários |

## 4. Descrição do ambiente dos usuários

A aplicação está inserida no contexto cotidiano onde **os usuários membros** utilizam de seus aparelhos desktop, notebook ou celular com acesso à rede para pesquisar e planejar uma viagem. Além disso, a maioria dos usuários utilizam das redes sociais para compartilhar os momentos de suas viagens com outros usuários. Normalmente, os usuários encontram-se dispersos e frustados devido as diversas partes da viagem que devem ser organizadas, como hospedagem, transporte, lazer e alimentação, e que dependem de mais de uma aplicação para fazer a filtragem de todas as informações disponiveis para cada uma delas. Com isso, a aplicação deve unir todos as partes da viagem sendo criado um roteiro com possibilidade de filtragem das informações disponibilizando várias possibilidades de planejamento aos usuários e também podendo esse usuário fazer o compartilhamento com a comunidade de membros de suas experiências. 

Por outro lado, **os usuários parceiros** são pequenos, médios e grandes empreendedores que disponibilizam de serviços que, normalmente, já são divulgados em aplicações diversas e padronizadas para um tipo especifico de serviço não realizando uma ligação direta com as demais etapas de elaboração de uma viagem. Além disso, por causa da divulgação dispersa torna-se dificil analisar e obter uma totalidade dos acessos e comentários dos clientes sobre esses serviços. A aplicação nesse contexto propõem um espaço para a divulgação desses serviços que cativa os usuário com as mais diversas combinações daquele serviço com as demais etapas da viagem, além de disponibilizar as analises de acessos e comentários dos usuários membros sobre os serviços prestados pelos usuários parceiros.

## 5. Principais necessidades dos usuários

**Os usuários membros** buscam uma aplicação prática e rápida para o planejamento de sua viagem a qual disponibilize da criação de roteiros que unifique todas as etapas de elaboração da viagem de maneira personalizada por meio de filtros que seguem as preferências do usuário. Também é esperado que os usuários possam compartilhar suas experiências e seus roteiros e realizar comentários com os demais membros da comunidade.

**Os usuários parceiros** buscam uma aplicação que disponibilize a funcionalidade de divulgação de seus serviços e que disponha de análises de acesso e comentários dos usuários membros sobre esses serviços. Além disso, buscam ampliar o seu público com uma alternativa inovadora que busca cativa os usuários membros com a criação de roteiros completos com diversas combinações do serviço prestado com as demais etapas da viagem.

## 6. Alternativas concorrentes

**Booking.com, Trip.com, Hoteis.com, Expedia** - conecta o turista ao prestador de serviço (hospedagem, voos, aluguel de carros, etc.), utilizando a infraestrutura do site para fechar as reservas dos serviços e tratar as demais questões relacionadas (cancelamento, reembolso, etc.). Funciona como um marketplace de viagens. Também possibilita ao usuário fazer um comparativo de preços dos serviços desejados e aos prestadores de serviço a possibilidade de colocar o seu serviço em evidência frente a outros serviços, por meio de anúncios pagos.

**Tripadvisor** - planejador de viagens que conecta o usuário a outros viajantes, promovendo o compartilhamento de experiências de viagens. Também possibilita ao usuário descobrir opções de lazer, gastronomia, excursões, etc. no local desejado. Os usuários podem avaliar os serviços contratados e compartilhar fotos e comentários sobre suas experiências.

**Trivago** - mecanismo de metabusca que compara preços e ofertas de acomodações fornecidos por vários sites de reservas no mundo todo, incluindo agências de viagens online, redes de hotéis ou acomodações independentes. O usuário utiliza o trivago para comparar preços dos serviços e realiza a reserva no site de sua preferência.

## 7. Visão geral do produto

A aplicação Rudiá possui uma proposta inovadora que busca como principal objetivo a praticidade e a rapidez na elaboração de roteiros de viagem personalizados para cada usuário, sendo a unificação de todas as etapas de uma viagem realizadas em uma única aplicação. A Rudiá também propõem um ambiente interativo entre os usuários membros disponibilizando através de um sistema de mídia social o compartilhamento das aventuras turisticas no Rio Grande do Norte de maneira singular por cada usuário. A Rudiá destaca-se por sair dos padrões de aplicativos de turismo que abordam cada etapa da viagem de maneira singular disponibilizando informações de hospedagem, transporte, lazer, alimentação e turismo em todo o Rio Grande do Norte.

Além disso, a Rudiá também inclui as parcerias com pequenos, médios e grandes empreendedores, disponibilizando uma plataforma de divulgação de serviços e possibilitando uma interatividade direta entre os prestadores de serviços e os clientes no sistema de mídia social da Rudiá. A aplicação também disponibiliza as analises de acesso e comentários feitos pelos usuários fornecendo uma total dimensão do engajamento do serviço em todo RN. A inovadora ideia de roterização completa da viagem também enaltece os serviços dos usuários parceiros que possuem combinações diversas com todas as etapas da viagem.

## 8. Requisitos funcionais

| Código              | Nome                | Descrição           | Prioridade          | Usuário de Referência |
| :-----------------: | :-----------------: | :-----------------: | :-----------------: | :-------------------: |
| F01 | Sistema de Cadastro de Usuários Membros | Permitir o **usuário visitante** realizar o cadastro utilizando de nome (username), e-mail e senha para obter acesso ao **perfil de membro** na aplicação | Alta | Visitante |
| F02 | Sistema de Cadastro de Usuários Parceiros | Permitir o **usuário visitante** realizar o cadastro utilizando de nome (pessoa ou empresa), e-mail, senha e CPF da pessoa (Pessoa Física) ou CNPJ da empresa (Pessoa Jurídica) para obter acesso ao **perfil de parceiro** na aplicação | Média | Visitante |
| F03 | Sistema de Login | Permitir o **usuário visitante** de entra em um sessão com a conta de perfil criada (**usuário membro** ou **usuário parceiro**) | Alta | Visitante |
| F04 | Personalização de Perfil de Usuário Membro | Permitir o **usuário membro** após abrir sessão definir suas preferencias das informações fornecidas pela aplicação e dos dados de seu perfil | Alta | Membro |
| F05 | Personalização de Perfil de Usuário Parceiro | Permitir o **usuário parceiro** após abrir sessão definir as informações da empresa ou pessoa e também detalhamento do serviços prestados | Média | Parceiro |
| F06 | Criaçao de Roteiros Rápidos | Permitir o **usuário membro** criar roteiros rápidos por meio de perguntas sobre as etapas da viagem que seram analisadas por um algoritmo de construção de roteiro | Alta | Membro |
| F07 | Criação de Roteiros Completos | Permitir o **usuário membro** analisar e escolher as informações filtradas com suas preferencias para cada etapa da viagem elaborando de maneira autoral seu próprio roteiro | Alta | Membro |
| F08 | Filtro e Ordenação | Permitir o **usuário membro** de filtrar e de organizar as informações fornecidas na aplicação nas páginas de busca | Alta | Membro |
| F09 | Sistema de Mídia Social | Permitir o **usuário membro** compartilhar fotos e comentários de suas experiências de viagem além de seus roteiros e interagir com outros usuários da comunidade por meio de suas publicações | Alta | Membro |
| F10 | Sistema de Denuncia | Permitir os **usuários membros** realizar denuncias sobre as postagens feitas por outros **usuários membros** que dispõem de conteúdo nocivo | Alta | Membro |
| F11 | Catálogo de Fotos | Permitir o **usuário membro** buscar novas localidades e serviços por meio de um album de fotos com pequenas descrições | Alta | Membro |
| F12 | Sistema de Avaliação de UX | Permitir o **usuário membro** avaliar a experiência de seus roteiros de maneira singular (cada etapa) ou completa (roteiro compelto) e também realizar denuncias sobre os serviços | Alta | Membro |
| F13 | Fechamento de Serviços pela Aplicação | Permitir a conexão direta entre os serviços dos **usuários parceiros** informados na aplicação e o **usuário membro** | Média | Parceiro |
| F14 | Cadastro de Serviços | Permitir os **usuários parceiros** cadastrarem os seus serviços na aplicação, disponibilizando as informações necessárias aos **usuários membros** | Média | Parceiro |
| F15 | Interação com Membros | Permitir os **usuários parceiros** realizar iterações com postagens que referenciam seus serviços e também realizar postagens de divulgação para os **usuários membros** | Média | Parceiro |
| F16 | - | - | - |  

## 9. Requisitos não-funcionais

| Código              |  Nome               |          Descrição  |  Categoria          |  Classificação      |
| :-----------------: | :-----------------: | :-----------------: | :-----------------: | :-----------------: |
| NF01 | Criptografia de Dados | Os dados sensíveis dos usuários (**membro** ou **parceiro**) na aplicação devem ser criptografados | Segurança | Obrigatório |
| NF02 | Lei de Proteção de Dados (LPD) | Os dados fornecidos pelos usuários devem está conforme a LPD | Segurança | Obrigatório |
| NF03 | Responsividade da Aplicação | A aplicação deve ser compativel com os dispositivos moveis | Compatibilidade | Obrigatório |
| NF04 | Analise de Postagens | Remoção de postagens feitas pelos usuários (**membro** ou **parceiro**) que possuem conteúdo nocivo para à comunidade | Segurança | Obrigatório |
| NF05 | Criação de Sessões | Criação de sessões para salvamento de dados de perfil dos usuários (**membro** ou **parceiro**) | - | Obrigatório |
| NF06 | Modo Offline | Permitir o **usuário membro** obter informações específicas do roteiro de viagem sem a necessidade de conexão a internet | Compatibilidade | Obrigatório |
| NF07 | Compartilhamento de Localização | Permitir acesso pela aplicação à localização em tempo real do **usuário membro** | Segurança | Obrigatório |
| NF08 | - | - | - | - | 
