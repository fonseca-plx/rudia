## Entrevista de Teste de Usabilidade (Avaliação Empírica)

> **Nome do Projeto:** Rudiá \
> **Modalidade:** Presencial \
> **Ferramenta Utilizada:** \
> **Data da Entrevista:** 27/06/2026 \
> **Condutor:** Marcos Alexandre \
> **Recrutador:** Lucas Tales

---

### Fluxo do Sistema

#### Tarefa 1: Crie uma conta no sistema como Rudiero

#### Tarefa 2: Entre no sistema com a conta criada

#### Tarefa 3: Crie uma Viagem Personalizada:

- Com **Destino para Natal**
- Com **Duração de 4 Dias**
- Para **2 Adultos e 2 Crianças**
- Escolha **1 serviço de hospedagem**
- Escolha **3 serviços de alimentação**
- Escolha **2 serviços de lazer**
- Escolha **1 serviço de transporte**
- Escolha um **Nome** e **Descrição**
- Deixe a **Visibilidade Pública**

#### Tarefa 4: Acesse a Viagem criada

---

### Perfil do Entrevistado

> **Nome:** Mariana Costa \
> **Perfil Classificado:** APOIADOR \
> **Familiaridade com o Sistema:** PRIMEIRO CONTATO

---

### Registro da Sessão

> **Ao observar a tela principal, para que serve o aplicativo?** \
> A entrevistada relatou que o sistema parece ser um aplicativo para planejar passeios turisticos, semelhante a outras plataformas tradicionais de pacotes turísticos. Entendeu que a ênfase da interface estava na personalização dos roteiros de viagens, permitindo que o próprio usuário monte sua experiência escolhendo hotéis e atrações turisticas. Mencionou que o design limpo dava a entender que se tratava de um serviço inovador.

#### Tarefa 01 - Observações

> O entrevistado localizou rapidamente a opção de cadastro. Ao iniciar o preenchimento, escolheu corretamente o perfil "Rudiero" por eliminação, já que deduziu não ser um "Parceiro" comercial, mas sugeriu que as nomenclaturas não são autoexplicativas. Sentiu alguma dificuldade na criação da senha, ja que as restrições para a criação não estavam explicitas na interface.

#### Tarefa 02 - Observações

> O login foi realizado sem qualquer obstáculo. A participante utilizou as credenciais recém-criadas e foi autenticado imediatamente, elogiando o tempo de resposta da plataforma.

#### Tarefa 03 - Observações

##### Etapa 1 - Informações Iniciais da Viagem

> O preenchimento dos dados base da viagem foi executado de forma rápida e intuitiva. A intrevistada destacou positivamente a usabilidade do calendário para selecionar o intervalo de 4 dias.

##### Etapa 2 - Seleção dos Serviços

> Durante esta etapa, a entrevistada demonstrou uma alta carga cognitiva. Conseguiu selecionar a hospedagem e o transporte com facilidade. No entanto, ao precisar escolher 3 serviços de alimentação e 2 de lazer, a participante ficou confusa quanto à quantidade de itens já adicionados. Relatou que a ausência de um "painel de resumo" ou contador visível a forçava a rolar a tela repetidas vezes para conferir os cards que já haviam sido marcados.

##### Etapa 3 - Finalização da Viagem

> A usuária inseriu o nome e a descrição solicitadas, apresentou uma leve confusão quanto ao botão de visibilidade, destacando que ela esperava que o botão estivesse melhor posicionado. Contudo, conseguiu concluir a criação normalmente.

#### Tarefa 04 - Observações

> A participante navegou até a área de perfil e identificou prontamente a aba de viagens. Conseguiu acessar os detalhes da viagem recém-criada clicando diretamente no card. Conseguiu visualizar as informações da viagem que ela tinha acabado de criar, e mencionou que sentiu falta de um botão de compartilhamento, uma vez que ela iria compartilhar a viagem via whatsapp.

---

### Registros do _debrief_

#### 1 - Como você avalia a facilidade de realizar as tarefas propostas no sistema?

> Regular

#### 2 - De modo geral, quão satisfeito você se sentiu ao usar este sistema?

> Satisfeito

#### 3 - As informações na tela estavam claras e fáceis de entender?

> Razoável

#### 4 - O que você mais gostou no sistema?

> A intrevistada aprovou a liberdade oferecida para montar a viagem. Achou interessante a possibilidade de escolher a quantidade de passeios e restaurantes em uma unica plataforma. Também elogiou a estetica do site.

#### 5 - O que você menos gostou no sistema? (Pontos de Melhoria)

> A entrevistada apontou como principal frustração a etapa de múltipla seleção de serviços. Afirmou que se sentiu "perdida" sem um indicador claro de progresso (ex: "2 de 3 restaurantes escolhidos"). Além disso, criticou a falta de clareza preventiva nas regras de senha durante o cadastro, o que gerou um retrabalho desnecessário.

---

### Problemas Encontrados (Avaliação Heurística)

| Nº | Problema Encontrado | Tela | Gravidade | Esforço | Possível Solução |
| -- | ------------------- | ---- | --------- | ------- | ---------------- |
| 1  | Regras de formatação de senha não informadas de forma preventiva, apenas como validação de erro. | Cadastro | Baixa | Leve | Exibir os requisitos de segurança da senha permanentemente em um texto de apoio abaixo do campo antes mesmo da digitação. |
| 2  | Nomenclaturas de tipo de conta "Parceiro" e "Rudiero" não possuem contexto ou explicação suficiente para novos usuários. | Cadastro | Média | Leve | Inserir descrições curtas ou tooltips explicativos acompanhando os radio buttons ou cards de seleção de perfil. |
| 3  | Ausência de um contador, resumo ou carrinho visível durante a seleção múltipla de serviços, forçando a memorização por parte do usuário. | Criar Viagem Personalizada | Alta | Moderado | Implementar um painel fixo inferior (sticky footer) ou lateral que mostre o progresso em tempo real das seleções por categoria. |
| 4  | A configuração de visibilidade da viagem não possui proximidade gestáltica com a ação principal de finalização do formulário. | Criar Viagem Personalizada | Baixa | Leve | Reposicionar o campo de toggle para imediatamente acima ou ao lado do botão final de "Salvar Viagem". |