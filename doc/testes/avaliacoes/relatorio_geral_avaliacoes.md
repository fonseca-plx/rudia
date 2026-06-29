# Relatório Consolidado de Avaliação — Rudiá

## Tabela de Problemas Encontrados

| Nº | Problema Encontrado | Onde Foi Encontrado | Gravidade | Esforço | Sugestão de Melhoria |
|:--:|---------------------|:-------------------:|:---------:|:-------:|----------------------|
| 1 | Botão principal de ação induz ao erro, tentando iniciar o roteiro sem solicitar ou orientar sobre a necessidade de login prévio. | USABILIDADE | Média | Moderado | Redirecionar o botão para a tela de login/cadastro com um aviso prévio ("Faça login para começar"). |
| 2 | Usuário precisa descer muito a tela para encontrar um botão de cadastro. | USABILIDADE | Alta | Moderado | Colocar um botão de cadastro no topo da tela. |
| 3 | Ausência de ação de cadastro diretamente visível na navegação primária da Homepage. | USABILIDADE | Média | Leve | Expor botão de cadastro como ação primária ao lado de "Entrar". |
| 4 | O fluxo de cadastro exige que o usuário acesse a tela de login antes de encontrar a opção de criação de conta, aumentando desnecessariamente a quantidade de etapas. | USABILIDADE | Baixa | Leve | Disponibilizar um botão "Criar Conta" diretamente na página inicial e no cabeçalho. |
| 5 | O botão principal laranja da homepage não está funcionando. | USABILIDADE | Alta | Moderada | Implementar a funcionalidade correspondente ao botão. |
| 6 | As funcionalidades "Esqueceu a senha?" e "Continuar com Google" não funcionam, deixando o usuário sem alternativas de acesso. | INSPEÇÃO | Alta | Grande | Implementar o fluxo de recuperação de senha por e-mail e a autenticação via OAuth do Google. |
| 7 | Mensagem de erro de validação de senha genérica, sem informar ao usuário qual requisito específico não foi atendido. | USABILIDADE | Alta | Leve | Individualizar as mensagens de erro (ex: "Sua senha precisa ter pelo menos um número"). |
| 8 | Dificuldade para criar conta: o sistema não deixa claro o que falta para aceitar a senha. | USABILIDADE | Alta | Moderado | Exibir claramente o motivo de rejeição da senha. |
| 9 | Regras de formatação de senha não informadas de forma preventiva, apenas como validação de erro. | USABILIDADE | Baixa | Leve | Exibir os requisitos de senha permanentemente abaixo do campo antes mesmo da digitação. |
| 10 | Nomenclaturas de tipo de conta "Parceiro" e "Rudiero" não possuem contexto ou explicação suficiente para novos usuários. | USABILIDADE | Média | Leve | Inserir descrições curtas ou tooltips explicativos acompanhando os campos de seleção de perfil. |
| 11 | Formato de entrada da Data de Nascimento utiliza o padrão norte-americano (MM/DD/YYYY), incompatível com o padrão cultural brasileiro. | USABILIDADE | Alta | Leve | Alterar a máscara e o locale do componente de calendário para o formato nacional (DD/MM/AAAA). |
| 12 | No modal de login, não há indicação visual de carregamento ao clicar em "Entrar". | INSPEÇÃO | Média | Leve | Adicionar spinner ou animação de loading no botão, desabilitando-o para evitar cliques múltiplos. |
| 13 | A Política de Privacidade e Termos de Uso aparecem apenas no rodapé em fonte pequena, sem checkbox de aceite explícito, contrariando boas práticas de LGPD. | INSPEÇÃO | Alta | Moderado | Tornar os links mais visíveis e incluir checkbox de aceite explícito no fluxo de cadastro. |
| 14 | Os links de Termos de Uso e Política de Privacidade no fluxo de cadastro/login não estão funcionando. | INSPEÇÃO | Alta | Moderado | Elaborar os artefatos e corrigir o funcionamento dos links na interface. |
| 15 | Os ícones de filtro e ordenação estão visíveis mas não executam nenhuma ação, dando falsa impressão de funcionalidade disponível. | INSPEÇÃO | Alta | Grande | Implementar o painel de filtros e lógica de ordenação, ou remover os ícones enquanto a funcionalidade não estiver disponível. |
| 16 | Chips ou filtros rápidos pré-definidos (ex.: faixa de preço, avaliação) não são exibidos nas telas de seleção de serviços. | INSPEÇÃO | Média | Moderado | Exibir chips de filtros rápidos abaixo da barra de pesquisa para facilitar a filtragem. |
| 17 | O botão "Crie uma viagem rápida", a barra de pesquisa e itens de navegação "Descobrir" e "Comunidade" não funcionam. | INSPEÇÃO | Alta | Grande | Implementar as funcionalidades correspondentes a cada elemento. |
| 18 | Links do Footer não são funcionais. | INSPEÇÃO | Alta | Moderado | Implementar os redirecionamentos correspondentes. |
| 19 | Falta de transparência em dados pessoais no Footer. | INSPEÇÃO | Alta | Leve | Inserir política de privacidade real e acessível. |
| 20 | Cards da Homepage possuem aparência de interatividade sem comportamento associado (falsa affordance). | INSPEÇÃO / USABILIDADE | Alta | Leve | Remover sinais de clique (pointer/hover) de elementos estáticos ou implementar a navegação correspondente. |
| 21 | Seção decorativa da Homepage sem exploração de conteúdo. | INSPEÇÃO | Média | Grande | Linkar cards para páginas de detalhe. |
| 22 | Inconsistência de componentes clicáveis na Homepage. | INSPEÇÃO | Média | Moderado | Padronizar comportamento clicável entre os componentes. |
| 23 | Falta de feedback visual na ação de curtida dos cards. | INSPEÇÃO | Baixa | Leve | Alterar cor do ícone e adicionar contador de curtidas. |
| 24 | Ausência de um seletor de idioma, sendo que a plataforma é voltada a viagens e pode receber usuários estrangeiros. | INSPEÇÃO | Média | Moderado | Adicionar seletor de idioma visível e acessível no header (PT / EN / ES). |
| 25 | O header não é responsivo: em telas menores os elementos de navegação não se adaptam adequadamente. | INSPEÇÃO | Alta | Grande | Implementar layout responsivo com menu hamburguer ou versão colapsada para telas menores. |
| 26 | Ambiguidade no CTA "Viagem rápida" na seção Hero da Homepage. | INSPEÇÃO | Baixa | Leve | Alterar para "Começar Roteiro Agora". |
| 27 | Espaçamento mal resolvido no Banner da Homepage. | INSPEÇÃO | Baixa | Leve | Centralizar elementos e corrigir o espaçamento. |
| 28 | Homepage não possibilita apresentação de informações por filtro e ordenação. | INSPEÇÃO | Média | Moderado | Criar e implementar filtros na Homepage. |
| 29 | Não há fluxo de onboarding ou convite guia para novos usuários; a tela exibe conteúdo denso sem orientar o visitante. | INSPEÇÃO | Baixa | Moderado | Criar banner ou modal de boas-vindas para usuários não autenticados, explicando o propósito do Rudiá. |
| 30 | Ausência de um botão de confirmação no seletor de dias e quantidade de passageiros. | USABILIDADE | Média | Leve | Adicionar botão claro de "Confirmar" ou "Aplicar" na parte inferior do modal de seleção. |
| 31 | Dificuldade em perceber as etapas do processo de criação da viagem. | USABILIDADE | Média | Leve | Adicionar indicador visual das etapas (ex: stepper/breadcrumb). |
| 32 | Baixa visibilidade do controle de avanço entre etapas do fluxo de serviços. | USABILIDADE | Baixa | Leve | Aumentar destaque visual do controle de navegação (tamanho, contraste ou rótulo). |
| 33 | Para avançar entre etapas, o usuário precisa subir a tela e clicar em uma seta no topo, fugindo do padrão convencional de formulários em etapas. | INSPEÇÃO | Média | Moderado | Inserir botão primário "Próxima Etapa" ou "Continuar" na parte inferior de cada tela. |
| 34 | Não há indicação clara de que a seleção dos serviços é realizada através do modal de detalhes do serviço. | USABILIDADE | Média | Leve | Adicionar texto explicativo, tooltip ou indicador visual nos cards informando como realizar a seleção. |
| 35 | Ausência de explicitação das regras de seleção de serviços (limites por categoria). | USABILIDADE | Média | Leve | Adicionar indicação clara de regras por categoria no momento da seleção. |
| 36 | A regra de negócio que limita a seleção de apenas uma hospedagem e um transporte não está explícita na interface. | USABILIDADE | Média | Leve | Exibir mensagens informativas nas seções de Hospedagem e Transporte indicando o limite de seleção. |
| 37 | Falta de orientação contextual durante a seleção dos serviços, exigindo que o usuário descubra regras por tentativa e erro. | USABILIDADE | Baixa | Moderado | Adicionar instruções e informações sobre os limites de seleção no início de cada categoria. |
| 38 | Elementos visuais com aparência de interatividade sem comportamento associado nas telas de seleção. | USABILIDADE | Média | Moderado | Ajustar estilo visual de elementos estáticos para remover sinais de clique. |
| 39 | Os campos "Onde", "Duração" e "Quem" não apresentam dicas sobre o que cada um espera, especialmente "Quem" que usa o termo "rudieros". | INSPEÇÃO | Média | Leve | Adicionar tooltip ou texto auxiliar explicando o que é "rudieros" e o formato esperado dos demais campos. |
| 40 | Não há um botão explícito de "Pular etapa" nas etapas de seleção de serviços. | INSPEÇÃO | Média | Leve | Adicionar botão ou link de texto "Pular esta etapa" visível em cada etapa. |
| 41 | Ausência de opção para cancelar a criação da viagem no meio do processo. | INSPEÇÃO | Média | Leve | Adicionar botão "Cancelar" em todas as etapas, com modal de confirmação para evitar perdas acidentais. |
| 42 | Ausência de um contador, resumo ou carrinho visível durante a seleção múltipla de serviços, forçando memorização. | USABILIDADE | Alta | Moderado | Implementar painel fixo ou lateral que mostre o progresso em tempo real das seleções por categoria. |
| 43 | Durante a seleção e na tela final, não há um resumo visível dos itens já escolhidos. | INSPEÇÃO | Média | Moderado | Implementar painel lateral fixo ou botão "Ver Resumo" expansível ao longo de todo o fluxo. |
| 44 | O usuário é forçado a abrir o modal de cada serviço para selecioná-lo, exigindo múltiplos cliques para uma ação simples. | INSPEÇÃO | Média | Leve | Inserir botão de ação rápida para seleção diretamente nos cards da listagem. |
| 45 | A opção de ordenação do fluxo de criação de viagem não está funcionando. | INSPEÇÃO | Média | Moderado | Garantir que o usuário consiga ordenar os serviços de acordo com os critérios disponíveis. |
| 46 | Os títulos dos cards estão truncados com reticências, impedindo a leitura do nome completo. | INSPEÇÃO | Alta | Moderado | Aumentar largura dos cards ou permitir quebra de linha no título para exibição completa. |
| 47 | Texto truncado em Viagem (Etapa 2). | INSPEÇÃO | Média | Moderado | Permitir quebra de linha no elemento. |
| 48 | O orçamento exibido apresenta inconsistência e não reflete corretamente o custo total acumulado das seleções. | INSPEÇÃO | Alta | Moderado | Garantir que o orçamento seja atualizado em tempo real a cada seleção ou remoção de item. |
| 49 | O valor do "Orçamento necessário" possui o mesmo peso visual de textos auxiliares, falhando na hierarquia de importância. | INSPEÇÃO | Média | Leve | Aumentar escala da fonte e aplicar maior peso ao valor monetário, ou destacá-lo com a cor primária. |
| 50 | A configuração de "Visibilidade" não possui rótulos explicando o que cada estado do toggle significa. | INSPEÇÃO | Média | Leve | Adicionar rótulos textuais dinâmicos ao lado do toggle (ex.: "Privada 🔒" / "Pública 🌐"). |
| 51 | A configuração de visibilidade da viagem não possui proximidade gestáltica com a ação principal de finalização. | USABILIDADE | Baixa | Leve | Reposicionar o toggle para imediatamente acima ou ao lado do botão "Salvar Viagem". |
| 52 | Ausência de validação de dados em tempo real e botão destrutivo "Descartar" próximo ao "Salvar", com risco de clique acidental. | INSPEÇÃO | Alta | Moderado | Implementar validações visuais inline e modal de confirmação obrigatório antes de ações destrutivas. |
| 53 | Inversão crítica dos botões no formulário da Etapa 6. | INSPEÇÃO | Alta | Leve | Corrigir posição dos botões: ação primária à direita, secundária à esquerda. |
| 54 | Área de toque pequena na Etapa 1 da criação de viagem. | INSPEÇÃO | Média | Leve | Aumentar área clicável dos elementos de interação. |
| 55 | O campo de nome da viagem aparece totalmente em branco, ignorando o destino já escolhido. | INSPEÇÃO | Baixa | Moderado | Auto preencher o campo com sugestão baseada no destino selecionado. |
| 56 | O sistema exige que o usuário preencha "Nome da Viagem" e "Descrição" do zero, sem aproveitar os dados já inseridos. | USABILIDADE | Baixa | Leve | Sugerir automaticamente um título com base no destino (ex: "Viagem para [Cidade Selecionada]"), permitindo edição. |
| 57 | Não há indicação visual de progresso (breadcrumb/migalha de pão) informando onde o usuário se encontra no fluxo. | INSPEÇÃO | Baixa | Moderado | Adicionar migalhas de pão nas páginas de login e criação de viagem. |
| 58 | Barras de pesquisa não sugerem informações enquanto o usuário digita (sem autocomplete). | INSPEÇÃO | Baixa | Moderado | Adicionar funcionalidade de autocomplete/sugestões dinâmicas. |
| 59 | O sistema não oferece sugestões preditivas ou templates automáticos nos campos de texto aberto. | INSPEÇÃO | Baixa | Moderado | Implementar sugestões preditivas ou templates de descrição gerados a partir dos dados do roteiro. |
| 60 | Não há um modal de desfazer ao adicionar ou remover um item do roteiro. | INSPEÇÃO | Média | Moderado | Implementar notificações toast com botão "Desfazer" após adição ou remoção de serviços. |
| 61 | A linguagem em algumas mensagens do sistema destoa do tom leve e amigável do restante da plataforma. | INSPEÇÃO | Média | Leve | Revisar mensagens para refletir a voz da marca com tom mais empático e entusiasmado. |
| 62 | Apesar de prometer "viagem personalizada", o sistema não faz perguntas sobre gostos ou preferências do usuário. | INSPEÇÃO | Média | Moderado | Inserir questionário rápido e opcional no início do fluxo para traçar o perfil do usuário. |
| 63 | Existe um sistema de avaliação de serviços, mas não está totalmente funcional. | INSPEÇÃO | Alta | Moderado | Permitir que o usuário realize avaliações de serviços de forma completa. |
| 64 | O campo de descrição da viagem não possui placeholder explicativo e nem contador de caracteres. | INSPEÇÃO | Baixa | Leve | Adicionar placeholder descritivo e contador de caracteres no textarea. |
| 65 | Os botões do modal de sucesso usam três cores diferentes sem relação com a paleta do sistema. | INSPEÇÃO | Média | Leve | Utilizar apenas as cores do design system (laranja como cor primária, verde apenas para estados concluídos). |
| 66 | O modal de confirmação "Viagem salva com sucesso!" não apresenta hierarquia visual clara entre as ações. | INSPEÇÃO | Média | Leve | Definir hierarquia visual clara: botão primário, secundário e terciário para guiar o usuário à ação mais relevante. |
| 67 | Os modais exibem o endereço completo incluindo CEP, informação excessivamente granular para a fase de planejamento. | INSPEÇÃO | Baixa | Leve | Exibir apenas bairro e cidade; reservar endereço completo para o voucher ou recibo final. |
| 68 | Falta de texto alternativo em imagem na seção Hero da Homepage. | INSPEÇÃO | Alta | Leve | Adicionar atributo `alt` descritivo nas imagens. |
| 69 | Ícones de redes sociais no Footer sem identificação ou aria-label. | INSPEÇÃO | Média | Leve | Adicionar rótulos textuais e atributos `aria-label` nos ícones. |
| 70 | Textos em cinza claro sobre fundo branco apresentam contraste potencialmente abaixo do mínimo WCAG AA (4,5:1). | INSPEÇÃO | Alta | Leve | Revisar a cor dos textos secundários para atender ao contraste mínimo exigido pelo WCAG AA. |
| 71 | Ausência de indicador de foco visível nos elementos interativos. | INSPEÇÃO | Alta | Leve | Garantir estilo visível para `:focus` em todos os elementos interativos. |
| 72 | O site não possui configurações de acessibilidade. | INSPEÇÃO | Alta | Moderado | Implementar menu de acessibilidade em todas as páginas. |
| 73 | O sistema não apresenta opção para ajuste de tamanho ou tipo de fonte. | INSPEÇÃO | Média | Moderado | Implementar menu de acessibilidade com botões para aumentar/diminuir a fonte e alternar tipografias. |
| 74 | Não existe possibilidade de ajuste de saturação de cores. | INSPEÇÃO | Alta | Moderado | Adicionar opção de ajuste de saturação de cores nas configurações de acessibilidade. |
| 75 | Não existem ferramentas de acompanhamento de leitura. | INSPEÇÃO | Alta | Moderado | Adicionar ferramenta de guia de leitura. |
| 76 | Não existe recurso de tradução simultânea para Libras. | INSPEÇÃO | Alta | Moderado | Adicionar recurso de tradução simultânea para Libras. |
| 77 | Não há ícone ou seção de ajuda contextual em nenhuma das telas analisadas. | INSPEÇÃO | Média | Grande | Adicionar ícone de ajuda (?) fixo em posição consistente em todas as telas, abrindo FAQ contextual. |
| 78 | Falta de clareza na configuração de privacidade da viagem na Etapa 6. | INSPEÇÃO | Alta | Leve | Adicionar rótulos textuais claros indicando o estado atual de privacidade. |

---

## Resumo Geral

### Contagem de Problemas

| Origem | Total |
|--------|:-----:|
| Detectados **somente na Inspeção** | 53 |
| Detectados **somente no Teste de Usabilidade** | 20 |
| Detectados **em ambas as avaliações** | 5 |
| **Total geral de problemas** | **78** |

> Os 5 problemas detectados em ambas foram consolidados em entrada única na tabela (itens 20, 31, 34, 35 e 55/56), evitando duplicidade.

![Gráfico de Avaliações](./assets/grafico_avaliacao.png)

---

## Considerações sobre as Avaliações

### Importância de realizar ambas

A inspeção e o teste de usabilidade são avaliações complementares: cada uma enxerga ângulos que a outra tende a deixar passar.

A **inspeção** (avaliação heurística) é conduzida por especialistas que percorrem a interface sistematicamente com base em diretrizes estabelecidas. Ela é eficiente para identificar violações de padrões, problemas de acessibilidade, inconsistências visuais e elementos não funcionais — especialmente aqueles que um usuário leigo poderia nem perceber conscientemente como um problema, mas que impactam a experiência. Neste projeto, a inspeção foi responsável pela grande maioria dos achados (53 exclusivos), incluindo questões críticas de LGPD, WCAG e comportamentos quebrados que passariam despercebidos num teste rápido.

O **teste de usabilidade**, por sua vez, coloca usuários reais em contato com o sistema e revela como as pessoas de fato interagem com ele — onde hesitam, onde erram, o que as frustra. Ele captura problemas de fluxo e expectativa que dificilmente um especialista anteciparia sem observar alguém usando o produto de verdade. Os 20 problemas exclusivos do teste de usabilidade deste projeto são um bom exemplo: questões como a dificuldade de entender o fluxo de etapas ou a falta de feedback nos seletores só ficaram evidentes na prática.

### Uma é melhor que a outra?

Não existe uma superior — elas respondem perguntas diferentes.

A inspeção é mais rápida, barata e reproduzível, sendo ideal nas fases iniciais ou quando não há acesso fácil a usuários. O teste de usabilidade é insubstituível para validar se as decisões de design fazem sentido para o público real, mas exige mais tempo, planejamento e recrutar participantes.

O resultado deste projeto reforça isso na prática: dos 78 problemas encontrados, apenas 5 apareceram em ambas as avaliações. Isso significa que cada método descobriu um conjunto de problemas praticamente distinto. Usar somente a inspeção teria deixado de fora 20 problemas reais de uso; usar somente o teste teria ignorado 53 violações documentadas. Realizar as duas é o que garante uma visão completa da qualidade da experiência.
