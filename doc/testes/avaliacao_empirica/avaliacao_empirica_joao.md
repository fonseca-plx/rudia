## Entrevista de Teste de Usabilidade (Avaliação Empírica)

> **Nome do Projeto:** Rudiá \
> **Modalidade:** Remoto \
> **Ferramenta Utilizada:** Google Meet \
> **Data da Entrevista:** 24/06/2026 \
> **Condutor:** João Vitor Bezerra \
> **Recrutador:** Gabriel Barbosa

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

> **Nome:** Lucas Henrique de Oliveira \
> **Perfil Classificado:** APOIADOR \
> **Familiaridade com o Sistema:** PRIMEIRO CONTATO

---

### Registro da Sessão

> **Ao observar a tela principal, para que serve o aplicativo?** \
> O entrevistado relatou que o sistema aparenta ser uma plataforma relacionada a turismo e viagens. Segundo sua percepção inicial, a aplicação permite que os usuários encontrem informações sobre destinos e realizem algum tipo de planejamento ou organização de viagens. O participante informou que, por se tratar de seu primeiro contato com o sistema, não conseguiu identificar de imediato todas as funcionalidades disponíveis.

#### Tarefa 01 - Observações

> O entrevistado acessou a opção "Entrar" no cabeçalho da página inicial e foi redirecionado para a tela de login. A partir dela, acessou a tela de cadastro, onde precisou escolher entre as opções de cadastro de Parceiro e Rudiero. O participante conseguiu concluir o cadastro como Rudiero sem dificuldades. Como observação, comentou que seria mais prático existir um acesso direto à tela de cadastro na página inicial, devido a quantidade exagerada de cliques para acessar um funcionalidade primária da aplicação.

#### Tarefa 02 - Observações

> O entrevistado não apresentou dificuldades para realizar o login. Após concluir o cadastro, foi redirecionado para a tela de autenticação pelo próprio sistema e conseguiu acessar a conta com sucesso na primeira tentativa.

#### Tarefa 03 - Observações

##### Etapa 1 - Informações Iniciais da Viagem

> Após o login, o entrevistado foi redirecionado para a página inicial e identificou o botão de criação de viagem no sistema. Ao iniciar o fluxo, preencheu o destino, a duração da viagem e a quantidade de viajantes sem dificuldades. O participante compreendeu facilmente o funcionamento do seletor de destino e do modal para definição de adultos e crianças.

##### Etapa 2 - Seleção dos Serviços

> O entrevistado apresentou uma breve dificuldade inicial para entender que a seleção dos serviços era realizada através do modal de detalhes do serviço. Após compreender o fluxo, conseguiu realizar as seleções. Durante a escolha dos serviços, também demonstrou dúvida ao tentar selecionar mais de uma hospedagem e mais de um transporte, pois ao selecionar um novo serviço o anterior era substituído. O participante relatou não ter compreendido inicialmente essa restrição, já que nas categorias de alimentação e lazer é possível selecionar múltiplos serviços. A regra de negócio foi compreendida posteriormente, porém não está explícita na interface.

##### Etapa 3 - Finalização da Viagem

> O entrevistado preencheu o nome, a descrição e definiu a visibilidade da viagem sem dificuldades. Após revisar as informações, utilizou a opção de salvar viagem e concluiu a criação da viagem com sucesso.

#### Tarefa 04 - Observações

> Após salvar a viagem, o entrevistado foi redirecionado para a página de perfil, onde visualizou uma mensagem de confirmação informando que a viagem havia sido criada com sucesso. Na seção de viagens, identificou facilmente a viagem recém-criada, exibida no topo da lista por ser a mais recente. Como já havia compreendido anteriormente o padrão de interação utilizado nos cards de serviço, clicou diretamente no card da viagem e acessou suas informações através do drawer lateral exibido pelo sistema. O participante conseguiu visualizar os detalhes da viagem sem dificuldades.

---

### Registros do _debrief_

#### 1 - Como você avalia a facilidade de realizar as tarefas propostas no sistema?

> Regular

#### 2 - De modo geral, quão satisfeito você se sentiu ao usar este sistema?

> Satisfeito

#### 3 - As informações na tela estavam claras e fáceis de entender?

> Razoável

#### 4 - O que você mais gostou no sistema?

> O entrevistado relatou que gostou da identidade visual do sistema, destacando que a interface é organizada, agradável e coerente com a proposta de turismo e viagens. Também mencionou que apreciou a possibilidade de personalizar a viagem por meio da seleção dos serviços, tornando a experiência mais flexível e personalizada.

#### 5 - O que você menos gostou no sistema? (Pontos de Melhoria)

> O entrevistado relatou que algumas regras de negócio não ficaram claras durante a utilização do sistema. Destacou a dificuldade inicial em compreender como os serviços eram selecionados e a falta de indicação de que apenas uma hospedagem e um transporte poderiam ser escolhidos, enquanto as categorias de alimentação e lazer permitiam múltiplas seleções. Além disso, apontou que o fluxo de cadastro poderia ser mais direto, com um acesso à criação de conta disponível diretamente na página inicial.

---

### Problemas Encontrados (Avaliação Heurística)

| Nº | Problema Encontrado  | Tela | Gravidade | Esforço  | Possível Solução |
| -- | -------------------- | ---- | --------- | -------- | ---------------- |
| 1  | O fluxo de cadastro exige que o usuário acesse a tela de login antes de encontrar a opção de criação de conta, aumentando a quantidade de etapas necessárias para uma ação comum. | Homepage / Login / Cadastro           | Baixa     | Leve     | Disponibilizar um botão "Criar Conta" diretamente na página inicial e no cabeçalho do sistema.                            |
| 2  | Não há indicação clara de que a seleção dos serviços é realizada através do modal de detalhes do serviço.                                                                         | Criar Viagem Personalizada | Média     | Leve     | Adicionar texto explicativo, tooltip ou indicador visual nos cards informando como realizar a seleção.                    |
| 3  | A regra de negócio que limita a seleção de apenas uma hospedagem e um transporte não está explícita na interface.                                                                 | Criar Viagem Personalizada | Média     | Leve     | Exibir mensagens informativas explicitas nas seções de Hospedagem e Transporte indicando que apenas um serviço pode ser selecionado. |
| 4  | Falta de orientação contextual durante a etapa de seleção dos serviços, exigindo que o usuário descubra algumas regras por tentativa e erro.                                      | Criar Viagem Personalizada | Baixa     | Moderado | Adicionar instruções de uso e informações sobre os limites de seleção logo no início de cada categoria de serviço.        |
