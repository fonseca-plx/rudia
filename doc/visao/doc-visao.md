# Documento de Visão

## Histórico de Revisões

| Data                | Versão              | Descrição           | Autores                                  |
| :-----------------: | :-----------------: | :-----------------: | :--------------------------------------: |
| 26/04/2025          | 1.0                 | Versão inicial      |  João Vitor Bezerra e Pedro Lucas Xavier |
| 31/05/2025          | 2.0                 | Atualizando RFs e Usuários     |  João Vitor Bezerra |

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
| 🔍 Visitante | Usuário de acesso primário à aplicação | Acesso limitado à aplicação podendo visualizar o feed com as principais postagens da comunidade, o catálogo de descobertas de atrações para viagem e realizar busca das informações sobre os serviços das etapas do roteiro de viagem podendo cria um **Roteiro Rápido** sem a opção de salvamento |
| 👤 Rudiero | Usuário que possui uma sessão com acesso completo à parte da aplicação para usuários padrão | Acesso completo à parte da aplicação para usuários padrão podendo visualizar o feed com as postagens da comunidade e interagir com outros usuários (**Rudieros** e **Parceiros**) publicando ou comentando nas postagens, também o **Rudiero** pode visualizar o catálogo de descobertas de atrações para as viagens, realizar a busca das informações sobre os serviços das etapas do roteiro de viagem além de conseguir criar **Roteiros Rápidos** e **Roteiros Completos** com a opção de salvamento. Além disso, também podem fazer uma avaliação completa dos serviços e dos roteiros de viagem. E por fim, também têm acesso a personalização do seu perfil com suas preferências na aplicação |
| 🤝 Parceiro | Usuário que possui uma sessão com acesso completo à parte da aplicação para usuários parceiros | Acesso completo à parte da aplicação para usuários parceiro podendo visualizar e interagir no feed da comunidade com outros usuários (**Parceiros** e **Rudieros**), também podem fazer o cadastro de seus estabelecimentos ou seus serviços para serem visualizados na aplicação pelos **Rudieros**, além do acesso as postagens e avaliações dos **Rudieros** sobre seus estabelecimentos e seus serviços |
| 🔨 Moderador | Usuário que está responsável por auxiliar o admnistrador na análise das propostas de membros parceiros e de membros parceiros que se candidatam para divulgar seus serviços na plataforma.|
| 🛠️ Administrador | Usuário que administra as partes da aplicação | Responsável por gerenciar os perfis de usuarios (**Rudieros** e **Parceiros**), os serviços dos **Parceiros**, as publicações do feed da comunidade, as denúncias dos usuários (**Rudieros** e **Parceiros**), as tags de serviços e as categorias que as tags são relacionadas. Além disso, podem também analisar as propostas de parceria e de serviços da aplicação |

## 4. Descrição do ambiente dos usuários

Os **Rudieros** são possiveis viajantes, viajantes assíduos ou viajantes casuais que utilizam de seus aparelhos desktop, notebook ou celular com acesso à rede para pesquisar e planejar uma viagem. Além disso, a maioria dos **Rudieros** utilizam das redes sociais para compartilhar os momentos de suas viagens com outros usuários. Normalmente, encontram-se dispersos e frustados devido as diversas partes da viagem que devem ser organizadas, como hospedagem, transporte, lazer e alimentação, e que dependem de mais de uma aplicação para fazer a filtragem de todas as informações disponiveis para cada uma delas. Com isso, a aplicação **Rudiá** deve unir todos as partes da viagem por meio da criação de roteiros com possibilidade de filtragem das informações e dos serviços disponibilizando várias possibilidades de planejamento. Além disso, disponibilizar aos **Rudieros** a interação com a comunidade por meio do compartilhamento de suas experiências de viagens com os roteiros criados.

Por outro lado, os **Parceiros** são pequenos, médios e grandes empreendedores que disponibilizam de serviços que, normalmente, já são divulgados em aplicações diversas e padronizadas para um tipo especifico de serviço. Dessa forma não há uma ligação direta com os demais serviços das etapas de elaboração de uma viagem. Além disso, por causa da divulgação dispersa torna-se dificil analisar e obter uma totalidade dos acessos e comentários dos clientes sobre esses serviços. A aplicação **Rudiá**, nesse contexto, propõem um espaço para a divulgação desses serviços que cativa os usuário com as mais diversas combinações de um serviço com os demais das outras etapas da viagem. Além disso, disponibilizando as avaliações, os comentários e as publicações que envolvem seus serviços e também possibilitando a interação com outros usuários (**Rudieros** e **Parceiros**). 

## 5. Principais necessidades dos usuários

Os **Rudieros** buscam uma aplicação prática e rápida para o planejamento de sua viagem a qual disponibilize da criação de roteiros que unifique todos os serviços das etapas de elaboração da viagem de maneira personalizada por meio de filtros que seguem as suas preferências. Também é esperado a possibilidade de compartilhar suas experiências e seus roteiros e interagir com a comuinidade da Rudiá.

Os **Parceiros** buscam uma aplicação que possua a funcionalidade de divulgação para seus serviços e que disponha das análises de acesso, comentários, avaliações e publicações que envolvam esses serviços. Além disso, buscam ampliar o seu público com uma alternativa inovadora que busca cativa com a criação de roteiros completos com diversas combinações do serviço prestado com as demais etapas da viagem e também possibilitar uma maior interação com o seu público - **Rudieros**.

## 6. Alternativas concorrentes

**Booking.com, Trip.com, Hoteis.com, Expedia** - conecta o turista ao prestador de serviço (hospedagem, voos, aluguel de carros, etc.), utilizando a infraestrutura do site para fechar as reservas dos serviços e tratar as demais questões relacionadas (cancelamento, reembolso, etc.). Funciona como um marketplace de viagens. Também possibilita ao usuário fazer um comparativo de preços dos serviços desejados e aos prestadores de serviço a possibilidade de colocar o seu serviço em evidência frente a outros serviços, por meio de anúncios pagos.

**Tripadvisor** - planejador de viagens que conecta o usuário a outros viajantes, promovendo o compartilhamento de experiências de viagens. Também possibilita ao usuário descobrir opções de lazer, gastronomia, excursões, etc. no local desejado. Os usuários podem avaliar os serviços contratados e compartilhar fotos e comentários sobre suas experiências.

**Trivago** - mecanismo de metabusca que compara preços e ofertas de acomodações fornecidos por vários sites de reservas no mundo todo, incluindo agências de viagens online, redes de hotéis ou acomodações independentes. O usuário utiliza o trivago para comparar preços dos serviços e realiza a reserva no site de sua preferência.

## 7. Visão geral do produto

A aplicação **Rudiá** possui uma proposta inovadora que busca como principal objetivo a praticidade e a rapidez na elaboração de roteiros de viagem personalizados para cada usuário, sendo a unificação de serviços de todas as etapas de uma viagem realizadas em uma única aplicação. A **Rudiá** também propõem um ambiente interativo entre os usuários (**Rudieros** e **Parceiros**) disponibilizando através de um sistema de mídia social o compartilhamento das aventuras turisticas no Rio Grande do Norte de maneira singular por cada usuário. A **Rudiá** destaca-se por sair dos padrões de aplicativos de turismo que abordam cada etapa da viagem de maneira singular, disponibilizando informações de hospedagem, transporte, lazer, alimentação e turismo em todo o Rio Grande do Norte em uma só aplicação.

Além disso, a Rudiá também inclui as parcerias com pequenos, médios e grandes empreendedores, disponibilizando uma plataforma de divulgação de serviços e possibilitando uma interatividade direta entre os prestadores de serviços e os clientes no sistema de mídia social da Rudiá. A aplicação também disponibiliza as analises de acesso, os comentários, as avaliações e as publicações feitos pelos **Rudieros** fornecendo uma total dimensão do engajamento do serviço em todo RN. A inovadora ideia de roterização completa da viagem também enaltece os serviços dos **Parceiros** que possuem combinações diversas com todas as etapas da viagem.

## 8. Requisitos funcionais

| Código              | Nome                | Descrição           | Prioridade          | Ator |
| :-----------------: | :-----------------: | :-----------------: | :-----------------: | :--: |
| RF01 | Sistema de Auto Cadastro de Usuário | Permitir o **Visitante** realizar o auto cadastro fornencendo os dados pessoais (nome e gênero), de contato (e-mail e telefone) e criar um  **Username** e **Senha** para obter acesso ao **perfil de Rudiero** na aplicação | Alta | Visitante |
| RF02 | Submissão de Proposta de Parceria | Permitir o **Visitante** realizar a submissão do formulário de proposta de parceria fornencendo os dados do empreendedor ou empresa (nome, telefone, e-mail e cidade), criando um  **Username** e **Senha** e submetendo o serviço para divulgação (RF03) para serem analisados pelo **Administrador** (RF20) e assim obter acesso ao **perfil de Parceiro** na aplicação | Média | Visitante |
| RF03 | Submissão de Proposta de Serviço | Permitir o **Visitante** (RF02) ou o **Parceiro** realizar a submissão do formúlario de proposta de serviço fornencendo os dados do serviço (nome, descrição, preços, dias e horários, Nº de pessoas, endereço, cep e cnpj) e adicionando **Tags** pré-cadastradas pelo **Administrador**. A proposta passará pela analise do **Administrador** (RF21) para ser divulgado na aplicação | Média | Vistante e Parceiro |
| RF04 | Sistema de Login | Permitir os usuários (**Rudieros** e **Parceiros**) abrirem uma sessão fornecendo **Username** e **Senha** para acessarem o seu perfil na aplicação | Alta | Rudiero e Parceiro |
| RF05 | Personalização de Perfil de Rudiero | Permitir o **Rudiero**, após abrir sessão, definir suas preferencias das informações na aplicação e gerenciar os dados de seu perfil, os seus roteiros e suas publicações | Alta | Rudiero |
| RF06 | Personalização de Perfil de Parceiro | Permitir o **Parceiro**, após abrir sessão, gerenciar os dados e informações do empreendedor ou empresa, os serviços e as publicações | Média | Parceiro |
| RF07 | Criação de Roteiro Rápido | Permitir o **Visitante** ou **Rudiero** criar roteiros rápidos por meio de perguntas pré-selecionadas sobre os serviços e informações das etapas da viagem e fornecendo com base nas respostas 3 possibilidades de roteiros prontos para o uso com a possibilidade de salvamento apenas para o **Rudiero** | Alta | Visitante e Rudiero |
| RF08 | Criação de Roteiro Completo | Permitir o **Rudiero** analisar e escolher as informações filtradas por **Tags** com **Categorias** pré-cadastradas pelo **Administrador** e com base nas suas preferencias definir os serviços e informações sobre cada etapa da viagem elaborando de maneira autoral seu próprio roteiro | Alta | Rudiero |
| RF09 | Filtro e Ordenação | Permitir o **Rudiero** filtrar e organizar as informações fornecidas na aplicação nas páginas de busca por meio de **Tags** com **Categorias** pré-cadastradas pelo **Administrador** | Média | Rudiero |
| RF10 | Sistema de Mídia Social | Permitir o **Rudiero** compartilhar postagens com fotos, serviços e roteiros com a comunidade. Também permitir que o **Parceiro** divulgue seus serviços por meio de postagens e ambos, **Rudiero** e **Parceiro**, possam interagir por meio de comentários nas postagens | Média | Rudiero e Parceiro |
| RF11 | Sistema de Denuncia | Permitir os usuários (**Rudiero** e **Parceiro**) realizarem denuncias sobre perfis, serviços e publicações que possuem conteúdo nocivo segundo as diretrizes da aplicação | Média | Rudiero e Parceiro |
| RF12 | Busca Avançada | Permitir o **Rudiero** buscar novas localidades e serviços por meio de um album de fotos com pequenas descrições | Baixa | Rudiero |
| RF13 | Sistema de Avaliação | Permitir o **Rudiero** avaliar a experiência de seus roteiros de maneira singular (cada serviço) ou completa (roteiro completo) | Média | Rudiero |
| RF14 | Gerenciar Perfis de Usuários | Permitir o **Administrador** gerenciar os perfis dos usuários (**Rudiero** e **Parceiro**) | Média | Administrador |
| RF15 | Gerenciar Serviços dos Parceiros | Permitir o **Administrador** gerenciar os serviços disponibilizados pelos **Parceiros** | Média | Administrador |
| RF16 | Gerenciar Publicações dos Usuários | Permitir o **Administrador** gerenciar as publicações dos usuários (**Rudiero** e **Parceiro**) feitas no feed do Rudiá | Média | Administrador |
| RF17 | Gerenciar Denúncias | Permitir o **Administrador** gerenciar as denúncias dos usuários (**Rudiero** e **Parceiro**) em relação a perfis, serviços e publicações | Média | Administrador |
| RF18 | Manter Tags | Permitir o **Administrador** realizar o CRUD (inserir, remover, atualizar e visualizar) as **Tags** que possuem uma **Categoria** (RF19) e fazem referência aos serviços divulgados na aplicação | Média | Administrador |
| RF19 | Gerenciamento de Categoria | Permitir o **Administrador** realizar o CRUD (inserir, remover, atualizar e visualizar) das **Categorias** que possuem **Tags** (RF18) que fazem referência aos serviços divulgados na aplicação | Média | Administrador |
| RF20 | Analisar Proposta de Parceria | Permitir o **Administrador** analisar os dados das propostas enviadas pelos **Visitantes** para permitir a persistência de um perfil de **Parceiro** | Média | Administrador |
| RF21 | Analisar Proposta de Serviço | Permitir o **Administrador** analisar os dados das propostas enviadas pelos **Visitantes** para permitir a persistência do serviço na aplicação | Média | Administrador |  

## 9. Requisitos não-funcionais

| Código              |  Nome               |          Descrição  |  Categoria          |  Classificação      |
| :-----------------: | :-----------------: | :-----------------: | :-----------------: | :-----------------: |
| RNF01 | Criptografia de Dados | Os dados sensíveis dos usuários (**Rudiero** e **Parceiro**) na aplicação devem ser criptografados | Segurança | Obrigatório |
| RNF02 | Lei de Proteção de Dados (LPD) | Os dados fornecidos pelos usuários (**Rudiero** e **Parceiro**) devem está conforme a LPD | Segurança | Obrigatório |
| RNF03 | Responsividade da Aplicação | A aplicação deve ser compativel com os dispositivos moveis | Compatibilidade | Obrigatório |
| RNF04 | Criação de Sessões | Criação de sessões para salvamento de dados de perfil dos usuários (**Rudiero** e **Parceiro**) | - | Obrigatório |
| RNF05 | Modo Offline | Permitir o **Rudiero** obter informações específicas do roteiro de viagem sem a necessidade de conexão a internet | Compatibilidade | Obrigatório |
| RNF06 | Compartilhamento de Localização | Permitir acesso pela aplicação à localização em tempo real do **Rudiero** | Segurança | Obrigatório |
| RNF07 | - | - | - | - | 
