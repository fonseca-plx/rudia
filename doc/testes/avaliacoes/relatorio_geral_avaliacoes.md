# Relatório Consolidado de Avaliação — Rudiá

## Tabela Geral de Problemas Encontrados

| Nº | Problema Encontrado | Onde Foi Encontrado | Gravidade | Esforço | Sugestão de Melhoria |
|:--:|---------------------|:-------------------:|:---------:|:-------:|----------------------|
| 1 | As funcionalidades "Esqueceu a senha?" e "Continuar com Google" não funcionam, deixando o usuário sem alternativas de acesso à conta. | INSPEÇÃO | Alta | Grande | Implementar o fluxo de recuperação de senha por e-mail e a autenticação via OAuth do Google. |
| 2 | Os ícones de filtro e ordenação estão visíveis nas telas de seleção de serviços mas não executam nenhuma ação, dando falsa impressão de funcionalidade. | INSPEÇÃO | Alta | Grande | Implementar o painel de filtros e a lógica de ordenação, ou remover os ícones enquanto a funcionalidade não estiver disponível. |
| 3 | O botão "Crie uma viagem rápida", a barra de pesquisa e os itens de navegação "Descobrir" e "Comunidade" no header não funcionam. | INSPEÇÃO | Alta | Grande | Implementar as funcionalidades correspondentes a cada elemento. |
| 4 | Links do Footer não são funcionais. | INSPEÇÃO | Alta | Moderado | Implementar os redirecionamentos correspondentes. |
| 5 | No modal de seleção de serviço não há opção rápida para "desfazer" a seleção ou remoção de um item do roteiro. | INSPEÇÃO | Média | Moderado | Implementar notificações toast com botão "Desfazer" logo após o usuário adicionar ou remover um serviço. |
| 6 | Na tela de salvar a viagem, o campo "Nome da Viagem" aparece em branco, ignorando os dados de destino já escolhidos. | INSPEÇÃO | Baixa | Moderado | Auto preencher o campo com uma sugestão baseada no destino selecionado, permitindo edição. |
| 7 | Barras de pesquisa não sugerem informações enquanto o usuário digita (sem autocomplete). | INSPEÇÃO | Baixa | Moderado | Adicionar funcionalidade de autocomplete/sugestões dinâmicas. |
| 8 | Nos campos de texto aberto, o sistema não oferece sugestões preditivas ou templates baseados no contexto do roteiro. | INSPEÇÃO | Baixa | Moderado | Implementar sugestões preditivas ou templates de descrição gerados a partir dos dados do roteiro. |
| 9 | Nas etapas de seleção de serviços não há botão explícito de "Pular etapa" ou "Continuar sem selecionar". | INSPEÇÃO | Média | Leve | Adicionar botão ou link de texto "Pular esta etapa" visível em cada etapa. |
| 10 | O usuário não possui opção explícita para cancelar a criação da viagem no meio do processo. | INSPEÇÃO | Média | Leve | Adicionar botão "Cancelar" em todas as etapas, com modal de confirmação para evitar perdas acidentais. |
| 11 | Ausência de validação em tempo real e botão destrutivo "Descartar" posicionado próximo ao "Salvar", com risco de clique acidental. | INSPEÇÃO | Alta | Moderado | Implementar validações visuais inline e modal de confirmação obrigatório antes de ações destrutivas. |
| 12 | Ambiguidade no CTA "Viagem rápida" na seção Hero da Homepage. | INSPEÇÃO | Baixa | Leve | Alterar para "Começar Roteiro Agora". |
| 13 | A linguagem em algumas mensagens do sistema destoa do tom leve e amigável do restante da plataforma. | INSPEÇÃO | Média | Leve | Revisar as mensagens para refletir a voz da marca com tom mais empático e entusiasmado. |
| 14 | Não há indicação visual de carregamento ao clicar no botão "Entrar" na tela de login. | INSPEÇÃO | Média | Leve | Adicionar spinner ou animação de loading no botão, desabilitando-o para evitar cliques múltiplos. |
| 15 | Falta de feedback visual na ação de curtida dos cards da Homepage. | INSPEÇÃO | Baixa | Leve | Alterar cor do ícone e adicionar contador de curtidas. |
| 16 | Os campos "Onde", "Duração" e "Quem" não apresentam dicas sobre o que cada um espera, especialmente o termo "rudieros". | INSPEÇÃO | Média | Leve | Adicionar tooltip ou texto auxiliar explicando o que é "rudieros" e o formato esperado dos demais campos. |
| 17 | Cards da Homepage possuem aparência de interatividade sem comportamento associado (falsa affordance). | INSPEÇÃO | Alta | Leve | Remover pointer/hover de elementos estáticos ou implementar a navegação correspondente. |
| 18 | Na configuração de "Visibilidade", o toggle não possui rótulos explicando o que cada estado significa. | INSPEÇÃO | Média | Leve | Adicionar rótulos textuais dinâmicos ao lado do toggle (ex.: "Privada 🔒" / "Pública 🌐"). |
| 19 | O campo de descrição da viagem não possui placeholder explicativo nem contador de caracteres. | INSPEÇÃO | Baixa | Leve | Adicionar placeholder descritivo e contador de caracteres no textarea. |
| 20 | Não há ícone ou seção de ajuda contextual em nenhuma das telas analisadas. | INSPEÇÃO | Média | Grande | Adicionar ícone de ajuda (?) fixo em posição consistente em todas as telas, abrindo FAQ contextual. |
| 21 | Existe um sistema de avaliação de serviços, mas não está totalmente funcional. | INSPEÇÃO | Alta | Moderado | Permitir que o usuário realize avaliações de serviços de forma completa. |
| 22 | Texto truncado na Viagem (Etapa 2). | INSPEÇÃO | Média | Moderado | Permitir quebra de linha no elemento. |
| 23 | Durante a seleção de serviços e na tela final não há resumo visível dos itens já escolhidos. | INSPEÇÃO | Média | Moderado | Implementar painel lateral fixo ou botão "Ver Resumo" expansível ao longo de todo o fluxo. |
| 24 | Espaçamento mal resolvido no Banner da Homepage. | INSPEÇÃO | Baixa | Leve | Centralizar os elementos e corrigir o espaçamento. |
| 25 | O valor do "Orçamento necessário" possui o mesmo peso visual de textos auxiliares, falhando na hierarquia de importância. | INSPEÇÃO | Média | Leve | Aumentar escala da fonte e aplicar maior peso ao valor monetário, ou destacá-lo com a cor primária. |
| 26 | Homepage não possibilita apresentação de informações por filtro e ordenação. | INSPEÇÃO | Média | Moderado | Criar e implementar filtros na Homepage. |
| 27 | Nas telas de seleção de serviços, nenhuma opção de filtro pré-definida é exibida (chips, faixas de preço, avaliação). | INSPEÇÃO | Média | Moderado | Exibir chips de filtros rápidos abaixo da barra de pesquisa para facilitar a filtragem. |
| 28 | A opção de ordenação do fluxo de criação de viagem não está funcionando. | INSPEÇÃO | Média | Moderado | Garantir que o usuário consiga ordenar os serviços de acordo com os critérios disponíveis. |
| 29 | Inversão crítica dos botões de ação no formulário da Etapa 6. | INSPEÇÃO | Alta | Leve | Corrigir posição: ação primária à direita e secundária à esquerda. |
| 30 | Para avançar entre etapas, o usuário precisa subir a tela e clicar em uma seta no topo, fugindo do padrão convencional. | INSPEÇÃO | Média | Moderado | Inserir botão "Próxima Etapa" ou "Continuar" na parte inferior de cada tela. |
| 31 | O orçamento exibido apresenta inconsistência e não reflete corretamente o custo total acumulado das seleções. | INSPEÇÃO | Alta | Moderado | Garantir que o orçamento seja atualizado em tempo real a cada seleção ou remoção de item. |
| 32 | Inconsistência de componentes clicáveis na Homepage (Cards). | INSPEÇÃO | Média | Moderado | Padronizar comportamento clicável entre os componentes. |
| 33 | Os botões do modal de sucesso pós-salvamento usam três cores diferentes sem relação com a paleta do sistema. | INSPEÇÃO | Média | Leve | Utilizar apenas as cores do design system nos botões do modal. |
| 34 | Os títulos dos cards estão truncados com reticências, impedindo a leitura do nome completo sem abrir o modal. | INSPEÇÃO | Alta | Moderado | Aumentar largura dos cards ou permitir quebra de linha no título para exibição completa. |
| 35 | Não há fluxo de onboarding ou convite guia para novos usuários na Homepage. | INSPEÇÃO | Baixa | Moderado | Criar banner ou modal de boas-vindas para usuários não autenticados, explicando o propósito do Rudiá. |
| 36 | O modal "Viagem salva com sucesso!" não apresenta hierarquia visual clara entre as ações disponíveis. | INSPEÇÃO | Média | Leve | Definir hierarquia visual clara: botão primário, secundário e terciário. |
| 37 | Não há indicação de onde o usuário se encontra no sistema (breadcrumb/migalha de pão). | INSPEÇÃO | Baixa | Moderado | Adicionar migalhas de pão nas páginas de login e criação de viagem. |
| 38 | O usuário é forçado a abrir o modal de cada serviço para selecioná-lo, exigindo múltiplos cliques para uma ação simples. | INSPEÇÃO | Média | Leve | Inserir botão de ação rápida para seleção diretamente nos cards da listagem. |
| 39 | O toggle de visibilidade exibe apenas um ícone de cadeado sem rótulo textual explicando os estados público/privado. | INSPEÇÃO | Média | Leve | Adicionar rótulos textuais dinâmicos indicando o estado atual (ex.: "Privada 🔒" / "Pública 🌐"). |
| 40 | Na tela de resumo, o sistema exige que o usuário preencha "Nome da Viagem" e "Descrição" do zero, sem aproveitar dados já inseridos. | INSPEÇÃO | Baixa | Leve | Sugerir automaticamente um título com base no destino (ex: "Viagem para [Cidade]"), permitindo edição livre. |
| 41 | Seção de cards decorativa na Homepage sem link para páginas de detalhe. | INSPEÇÃO | Média | Grande | Linkar cards para páginas de detalhe. |
| 42 | Apesar de prometer "viagem personalizada", o sistema não pergunta sobre gostos ou preferências do usuário. | INSPEÇÃO | Média | Moderado | Inserir questionário rápido e opcional no início do fluxo para traçar o perfil do usuário. |
| 43 | O header não é responsivo: em telas menores os elementos de navegação não se adaptam adequadamente. | INSPEÇÃO | Alta | Grande | Implementar layout responsivo com menu hamburguer ou versão colapsada para telas menores. |
| 44 | Os modais exibem endereço completo com CEP, informação excessivamente granular para a fase de planejamento. | INSPEÇÃO | Baixa | Leve | Exibir apenas bairro e cidade; reservar endereço completo para o voucher ou recibo final. |
| 45 | Área de toque pequena na Etapa 1 da criação de viagem. | INSPEÇÃO | Média | Leve | Aumentar a área clicável dos elementos de interação. |
| 46 | Falta de texto alternativo em imagem na seção Hero da Homepage. | INSPEÇÃO | Alta | Leve | Adicionar atributo `alt` descritivo nas imagens. |
| 47 | Ícones de redes sociais no Footer sem identificação ou aria-label. | INSPEÇÃO | Média | Leve | Adicionar rótulos textuais e atributos `aria-label` nos ícones. |
| 48 | Textos em cinza claro sobre fundo branco apresentam contraste abaixo do mínimo WCAG AA (4,5:1). | INSPEÇÃO | Alta | Leve | Revisar a cor dos textos secundários para atender ao contraste mínimo exigido pelo WCAG AA. |
| 49 | O site não possui configurações de acessibilidade. | INSPEÇÃO | Alta | Moderado | Implementar menu de acessibilidade em todas as páginas. |
| 50 | O sistema não apresenta opção para ajuste de tamanho ou tipo de fonte. | INSPEÇÃO | Média | Moderado | Implementar menu de acessibilidade com botões para aumentar/diminuir a fonte e alternar tipografias. |
| 51 | Ausência de indicador de foco visível nos elementos interativos. | INSPEÇÃO | Alta | Leve | Garantir estilo visível para `:focus` em todos os elementos interativos. |
| 52 | Não existe possibilidade de ajuste de saturação de cores. | INSPEÇÃO | Alta | Moderado | Adicionar opção de ajuste de saturação de cores nas configurações de acessibilidade. |
| 53 | Não existem ferramentas de acompanhamento de leitura. | INSPEÇÃO | Alta | Moderado | Adicionar ferramenta de guia de leitura. |
| 54 | Não existe recurso de tradução simultânea para Libras. | INSPEÇÃO | Alta | Moderado | Adicionar recurso de tradução simultânea para Libras. |
| 55 | Não há opção de troca de idioma em nenhuma tela, mesmo sendo uma plataforma de viagens com potencial público estrangeiro. | INSPEÇÃO | Média | Moderado | Adicionar seletor de idioma visível no header (PT / EN / ES). |
| 56 | Falta de clareza na configuração de privacidade da viagem na Etapa 6. | INSPEÇÃO | Alta | Leve | Adicionar rótulos textuais claros indicando o estado atual de privacidade. |
| 57 | A Política de Privacidade e Termos de Uso aparecem apenas no rodapé em fonte pequena, sem checkbox de aceite explícito, contrariando boas práticas de LGPD. | INSPEÇÃO | Alta | Moderado | Tornar os links mais visíveis e incluir checkbox de aceite explícito no fluxo de cadastro. |
| 58 | Os links de Termos de Uso e Política de Privacidade no fluxo de cadastro/login não estão funcionando. | INSPEÇÃO | Alta | Moderado | Elaborar os artefatos e corrigir o funcionamento dos links na interface. |
| 59 | Falta de transparência em dados pessoais no Footer. | INSPEÇÃO | Alta | Leve | Inserir política de privacidade real e acessível. |
| 60 | Botão principal de ação induz o usuário ao erro, tentando iniciar o roteiro sem orientar sobre a necessidade de login prévio. | USABILIDADE | Média | Moderado | Redirecionar o botão para a tela de login/cadastro com aviso prévio ("Faça login para começar"). |
| 61 | Mensagem de erro de validação de senha genérica, sem informar qual requisito específico não foi atendido. | USABILIDADE | Alta | Leve | Individualizar as mensagens de erro (ex: "Sua senha precisa ter pelo menos um número"). |
| 62 | Formato de entrada da Data de Nascimento utiliza o padrão norte-americano (MM/DD/YYYY), incompatível com o padrão cultural brasileiro. | USABILIDADE | Alta | Leve | Alterar a máscara e o locale do componente de calendário para o formato nacional (DD/MM/AAAA). |
| 63 | Ausência de um botão de confirmação no seletor de dias e quantidade de passageiros. | USABILIDADE | Média | Leve | Adicionar botão claro de "Confirmar" ou "Aplicar" na parte inferior do modal de seleção. |
| 64 | Usuário precisa descer muito a tela para encontrar um botão de cadastro. | USABILIDADE | Alta | Moderado | Colocar um botão de cadastro no topo da tela. |
| 65 | Dificuldade em perceber as etapas do processo de criação da viagem. | USABILIDADE | Média | Leve | Adicionar indicador visual das etapas (stepper/breadcrumb). |
| 66 | Ausência de ação de cadastro diretamente visível na navegação primária da Homepage. | USABILIDADE | Média | Leve | Expor botão de cadastro como ação primária ao lado de "Entrar". |
| 67 | Elementos visuais com aparência de interatividade sem comportamento associado (falsa affordance) nas telas de seleção. | USABILIDADE | Média | Moderado | Ajustar estilo visual de elementos estáticos para remover sinais de clique. |
| 68 | Baixa visibilidade do controle de avanço entre etapas do fluxo de serviços. | USABILIDADE | Baixa | Leve | Aumentar destaque visual do controle de navegação (tamanho, contraste ou rótulo). |
| 69 | Ausência de explicitação das regras de seleção de serviços (limites por categoria). | USABILIDADE | Média | Leve | Adicionar indicação clara de regras por categoria no momento da seleção. |
| 70 | Inconsistência de posicionamento dos botões de ação (Salvar/Cancelar) em relação a padrões convencionais. | USABILIDADE | Alta | Leve | Padronizar hierarquia visual: ação primária à direita e secundária à esquerda. |
| 71 | O fluxo de cadastro exige que o usuário acesse a tela de login antes de encontrar a opção de criação de conta. | USABILIDADE | Baixa | Leve | Disponibilizar botão "Criar Conta" diretamente na página inicial e no cabeçalho. |
| 72 | Não há indicação clara de que a seleção dos serviços é realizada através do modal de detalhes do serviço. | USABILIDADE | Média | Leve | Adicionar texto explicativo, tooltip ou indicador visual nos cards informando como realizar a seleção. |
| 73 | A regra de negócio que limita a seleção de apenas uma hospedagem e um transporte não está explícita na interface. | USABILIDADE | Média | Leve | Exibir mensagens informativas nas seções de Hospedagem e Transporte indicando o limite de seleção. |
| 74 | Falta de orientação contextual durante a seleção de serviços, exigindo que o usuário descubra regras por tentativa e erro. | USABILIDADE | Baixa | Moderado | Adicionar instruções e informações sobre os limites de seleção no início de cada categoria. |
| 75 | Dificuldade para criar conta: o sistema não deixa claro o que falta para aceitar a senha. | USABILIDADE | Alta | Moderado | Exibir claramente o motivo de rejeição da senha. |
| 76 | O botão principal laranja da Homepage não está funcionando. | USABILIDADE | Alta | Moderado | Implementar a funcionalidade correspondente ao botão. |
| 77 | Regras de formatação de senha não informadas de forma preventiva, apenas como validação de erro. | USABILIDADE | Baixa | Leve | Exibir os requisitos de senha permanentemente abaixo do campo antes mesmo da digitação. |
| 78 | Nomenclaturas de tipo de conta "Parceiro" e "Rudiero" não possuem contexto ou explicação para novos usuários. | USABILIDADE | Média | Leve | Inserir descrições curtas ou tooltips explicativos acompanhando os campos de seleção de perfil. |
| 79 | Ausência de contador, resumo ou carrinho visível durante a seleção múltipla de serviços, forçando memorização. | USABILIDADE | Alta | Moderado | Implementar painel fixo ou lateral que mostre o progresso em tempo real das seleções por categoria. |
| 80 | A configuração de visibilidade da viagem não possui proximidade gestáltica com a ação principal de finalização. | USABILIDADE | Baixa | Leve | Reposicionar o toggle para imediatamente acima ou ao lado do botão "Salvar Viagem". |

---

## Resumo Geral

### Totais por origem

| Origem | Total |
|--------|:-----:|
| Problemas levantados na Inspeção | 59 |
| Problemas levantados no Teste de Usabilidade | 21 |
| **Total bruto (com repetições)** | **80** |

### Análise de sobreposição

Ao cruzar os problemas das duas avaliações, foram identificados **5 problemas em comum**, envolvendo **12 entradas** no total entre as duas avaliações:

| Problema | Entradas envolvidas |
|----------|:-------------------:|
| Botão principal da Homepage não funcional / induz ao erro sem orientar o usuário | 3, 60, 76 |
| Falsa affordance — elementos visuais com aparência de interatividade sem ação associada | 17, 67 |
| Ausência de explicitação das regras de seleção de serviços por categoria | 9, 69 |
| Falta de indicação clara sobre como selecionar serviços via modal | 38, 72 |
| Senha sem feedback preventivo / mensagens de erro genéricas | 61, 75, 77 |

Cada problema é contado uma única vez, logo as 7 entradas redundantes (12 entradas − 5 problemas únicos) são descontadas do total bruto:

| Origem | Total |
|--------|:-----:|
| Somente na Inspeção | 54 |
| Somente no Teste de Usabilidade | 16 |
| Detectados em ambas as avaliações | 5 |
| Total bruto (com repetições) | 80 |
| Entradas redundantes a descontar | 7 |
| **Total de problemas únicos** | **73** |

![Grafico](./assets/grafico_avaliacao.png)

---

## Considerações sobre as Avaliações

### Importância de realizar ambas

A inspeção e o teste de usabilidade são avaliações complementares: cada uma enxerga ângulos que a outra tende a deixar passar.

A **inspeção** (avaliação heurística) é conduzida por especialistas que percorrem a interface sistematicamente com base em diretrizes estabelecidas. Ela é eficiente para identificar violações de padrões, problemas de acessibilidade, inconsistências visuais e elementos não funcionais — especialmente aqueles que um usuário leigo poderia nem perceber conscientemente como um problema, mas que impactam a experiência. Neste projeto, a inspeção foi responsável pela grande maioria dos achados (54 exclusivos), incluindo questões críticas de LGPD, WCAG e comportamentos quebrados que passariam despercebidos num teste rápido.

O **teste de usabilidade**, por sua vez, coloca usuários reais em contato com o sistema e revela como as pessoas de fato interagem com ele — onde hesitam, onde erram, o que as frustra. Ele captura problemas de fluxo e expectativa que dificilmente um especialista anteciparia sem observar alguém usando o produto de verdade. Os 16 problemas exclusivos do teste de usabilidade deste projeto são um bom exemplo: questões como a dificuldade de entender o fluxo de etapas ou a falta de feedback nos seletores só ficaram evidentes na prática.

### Uma é melhor que a outra?

Não existe uma superior — elas respondem perguntas diferentes.

A inspeção é mais rápida, barata e reproduzível, sendo ideal nas fases iniciais ou quando não há acesso fácil a usuários. O teste de usabilidade é insubstituível para validar se as decisões de design fazem sentido para o público real, mas exige mais tempo, planejamento e recrutar participantes.

O resultado deste projeto reforça isso na prática: dos 73 problemas únicos encontrados, apenas 5 apareceram nas duas avaliações. Isso significa que cada método descobriu um conjunto de problemas praticamente distinto. Usar somente a inspeção teria deixado de fora parte significativa dos problemas reais de uso; usar somente o teste teria ignorado a maioria das violações documentadas. Realizar as duas é o que garante uma visão completa da qualidade da experiência.
