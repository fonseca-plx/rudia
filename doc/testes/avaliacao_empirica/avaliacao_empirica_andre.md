## Entrevista de Teste de Usabilidade (Avaliação Empírica)

> **Nome do Projeto:** Rudiá 
> **Modalidade:** Presencial 
> **Ferramenta Utilizada:** Nenhuma 
> **Data da Entrevista:** 28/06/2026 
> **Condutor:** André Luiz Arnaud dos Santos 
> **Recrutador:** Lucas Tales

---

### Fluxo do Sistema

#### Tarefa 1: Crie uma conta no sistema como Rudiero

#### Tarefa 2: Entre no sistema com a conta criada

#### Tarefa 3: Crie uma Viagem Personalizada:

* Com **Destino para Natal**
* Com **Duração de 4 Dias**
* Para **2 Adultos e 2 Crianças**
* Escolha **1 serviço de hospedagem**
* Escolha **3 serviços de alimentação**
* Escolha **2 serviços de lazer**
* Escolha **1 serviço de transporte**
* Escolha um **Nome** e **Descrição**
* Deixe a **Visibilidade Pública**

#### Tarefa 4: Acesse a Viagem criada

---

### Perfil do Entrevistado

> **Nome:** Maria da Conceição Santos 
> **Perfil Classificado:** APOIADOR 
> **Familiaridade com o Sistema:** PRIMEIRO CONTATO

---

### Registro da Sessão

> **Ao observar a tela principal, para que serve o aplicativo?** 
> A participante observou a tela inicial e comentou que a plataforma parecia um site de agência de turismo, voltado para o planejamento de férias. Ela chegou a essa conclusão observando o grande destaque visual dado às imagens de destinos turísticos logo na primeira dobra da página.

#### Tarefa 01 - Observações

> A entrevistada demonstrou certa confusão com o fluxo de navegação logo no início. Em vez de procurar a opção de cadastro no cabeçalho, ela tentou iniciar a criação do roteiro clicando diretamente no botão central "Criar sua próxima aventura", sem notar que o sistema exigiria autenticação prévia. Ao ser redirecionada para a tela de registro, ficou visivelmente frustrada com a etapa da criação de senha: o sistema exibiu o alerta genérico "senha fraca OU possui caracteres inválidos", não deixando claro o que exatamente ela precisava corrigir. Para piorar a experiência, a participante perdeu um tempo considerável tentando preencher a data de nascimento, até perceber que o campo exigia o padrão americano (mês/dia/ano), o que causou estranheza e retrabalho.

#### Tarefa 02 - Observações

> Apesar dos obstáculos anteriores com a validação da senha e o formato da data de nascimento, a participante conseguiu realizar o login na sequência sem maiores dificuldades, acessando a conta recém-criada com sucesso.

#### Tarefa 03 - Observações

##### Etapa 1 - Informações Iniciais da Viagem

> Na etapa de preenchimento dos dados base da viagem, a escolha do destino fluiu bem. No entanto, a usuária relatou um incômodo ao usar o menu flutuante (modal) para definir a quantidade de dias e o número de viajantes. Ela hesitou por não encontrar um botão de "Confirmar" ou "Salvar" dentro da pequena janela. Acabou clicando fora da caixa por intuição, apenas para testar se os dados seriam mantidos, o que gerou um momento claro de insegurança.

##### Etapa 2 - Seleção dos Serviços

> Após a insegurança inicial com a definição dos dias e viajantes, a participante conseguiu prosseguir para a escolha dos serviços. As seleções de hospedagem, alimentação e lazer ocorreram de forma mais intuitiva.

##### Etapa 3 - Finalização da Viagem

> A finalização do roteiro, com a escolha do nome, descrição e visibilidade, foi realizada de forma ágil e sem dificuldades aparentes, concluindo a montagem da viagem com sucesso.

#### Tarefa 04 - Observações

> A participante navegou instintivamente até a área do perfil e localizou a aba de viagens de imediato, conseguindo acessar todos os detalhes do roteiro recém-criado sem nenhum obstáculo.

---

### Registros do *debrief*

#### 1 - Como você avalia a facilidade de realizar as tarefas propostas no sistema?

> Media

#### 2 - De modo geral, quão satisfeito você se sentiu ao usar este sistema?

> Indiferente

#### 3 - As informações na tela estavam claras e fáceis de entender?

> Pouco Claras

#### 4 - O que você mais gostou no sistema?

> "Achei a ideia muito legal. Depois que você passa daquela burocracia chata de criar a conta e entende como os botões funcionam, montar a viagem flui super bem. Escolher cada passeio e restaurante separadamente dá uma liberdade muito boa na hora de planejar."

#### 5 - O que você menos gostou no sistema? (Pontos de Melhoria)

> "Com certeza as mensagens de erro na hora do cadastro. Eu não fazia ideia do que estava errando na minha senha. E aquela caixinha de escolher quantas pessoas vão viajar fiquei na dúvida se tinha salvo ou não, porque não tinha um botão de 'OK' pra confirmar."

---

### Problemas Encontrados (Avaliação Heurística)

| Nº | Problema Encontrado | Tela | Gravidade | Esforço | Possível Solução |
| --- | --- | --- | --- | --- | --- |
| 1 | Botão principal de ação induz o usuário ao erro, tentando iniciar o roteiro sem solicitar ou orientar sobre a necessidade de login prévio. | Homepage | Média | Moderado | Redirecionar o botão para a tela de login/cadastro com um aviso prévio ("Faça login para começar"). |
| 2 | Mensagem de erro de validação de senha genérica, falhando em informar ao usuário qual requisito específico não foi atendido ("senha fraca OU possui caracteres inválidos"). | Cadastro | Alta | Leve | Individualizar as mensagens de erro (ex: "Sua senha precisa ter pelo menos um número" ou "Caracteres especiais não são permitidos"). |
| 3 | Formato de entrada da Data de Nascimento utiliza o padrão norte-americano (MM/DD/YYYY), incompatível com o modelo mental e cultural do usuário brasileiro. | Cadastro | Alta | Leve | Alterar a máscara de formatação e a localização (locale) do componente de calendário para o formato nacional (DD/MM/AAAA). |
| 4 | Ausência de um botão de confirmação no seletor de dias e quantidade de passageiros, gerando insegurança e carga cognitiva na interação. | Criar Viagem Personalizada | Média | Leve | Adicionar um botão claro de "Confirmar" ou "Aplicar" na parte inferior do modal de seleção de viajantes. |