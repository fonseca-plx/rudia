## Entrevista de Teste de Usabilidade (Avaliação Empírica)

> **Nome do Projeto:** Rudiá \
> **Modalidade:** Remoto \
> **Ferramenta Utilizada:** Google Meet \
> **Data da Entrevista:** 28/06/2026 \
> **Condutor:** Isaac Lira \
> **Recrutador:** Pedro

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

> **Nome:** Sara Daniely \
> **Perfil Classificado:** INDIFERENTE \
> **Familiaridade com o Sistema:** PRIMEIRO CONTATO

---

### Registro da Sessão

> **Ao observar a tela principal, para que serve o aplicativo?** \
> É um site para criar viagens.

---

#### Tarefa 01 - Observações

O usuário iniciou o fluxo pela página inicial e tentou criar uma conta. A principal fricção ocorreu na descoberta da ação de cadastro, que não está exposta diretamente na navegação primária da Home Page, exigindo que o usuário entre no fluxo de login primeiro para então localizar o link de criação de conta.

Esse padrão gerou um desvio desnecessário no fluxo de entrada, especialmente considerando que “criação de conta” é uma ação primária para usuários em primeiro contato. Após localizar o link correto, o processo de cadastro foi concluído sem dificuldades adicionais.

---

#### Tarefa 02 - Observações

O processo de autenticação ocorreu sem fricções relevantes. O usuário conseguiu realizar login com a conta recém-criada sem erros ou necessidade de assistência.

---

#### Tarefa 03 - Observações

Durante a criação da viagem, o usuário apresentou três tipos de dificuldade distintas:

**1. Problema de affordance e interpretação de elementos**
Alguns cards abaixo do componente principal aparentavam ser interativos, mas não possuíam comportamento clicável. Isso gerou dúvida inicial sobre o que era ação versus elemento apenas informativo.

**2. Problema de descoberta de interação**
O usuário teve leve dificuldade para compreender que a seleção de serviços ocorre via abertura de modal de detalhes. O ícone/controle de navegação entre etapas (seta de avanço) também não chamou atenção suficiente, exigindo exploração para ser identificado.

**3. Problema de modelo mental sobre regras de seleção**
Durante a seleção de serviços, o usuário tentou selecionar múltiplas hospedagens e múltiplos transportes, esperando consistência com outras categorias (alimentação e lazer). A limitação de seleção única nessas categorias não estava explicitamente comunicada, o que gerou quebra de expectativa.

Na etapa final, o usuário conseguiu preencher nome, descrição e visibilidade sem dificuldades relevantes e concluiu o fluxo com sucesso.

---

#### Tarefa 04 - Observações

Após salvar a viagem, o sistema realizou redirecionamento para o perfil com feedback de sucesso visível. O usuário identificou corretamente a viagem recém-criada no topo da lista e conseguiu acessá-la rapidamente.

A interação com o card já estava consolidada pelo aprendizado das etapas anteriores, permitindo abertura do drawer de detalhes sem novas dificuldades.

---

### Registros do _debrief_

#### 1 - Como você avalia a facilidade de realizar as tarefas propostas no sistema?
> Regular

#### 2 - De modo geral, quão satisfeito você se sentiu ao usar este sistema?
> Indiferente

#### 3 - As informações na tela estavam claras e fáceis de entender?
> Razoável

#### 4 - O que você mais gostou no sistema?
> A home page.

#### 5 - O que você menos gostou no sistema? (Pontos de Melhoria)

O principal problema percebido foi a inconsistência entre intenção e comportamento dos elementos da interface.

Elementos que pareciam interativos não eram clicáveis, enquanto interações importantes não eram imediatamente visíveis. Isso gerou necessidade de exploração e aumentou o custo cognitivo da navegação.

Também foi destacada a falta de clareza sobre regras de seleção de serviços, especialmente a limitação de escolha única em algumas categorias.

---

### Problemas Encontrados (Avaliação Heurística)

| Nº  | Problema Encontrado | Tela | Gravidade | Esforço | Possível Solução |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Ausência de ação de cadastro diretamente visível na navegação primária da Home Page | Homepage | Média | Leve | Expor botão de cadastro como ação primária ao lado de "Entrar". |
| 2 | Elementos visuais com aparência de interatividade sem comportamento associado (falsa affordance) | Criar Viagem Personalizada | Média | Moderado | Ajustar estilo visual de elementos estáticos para remover sinais de clique. |
| 3 | Baixa visibilidade do controle de avanço entre etapas do fluxo de serviços | Criar Viagem Personalizada | Baixa | Leve | Aumentar destaque visual do controle de navegação (tamanho, contraste ou rótulo). |
| 4 | Ausência de explicitação das regras de seleção de serviços (limites por categoria) | Criar Viagem Personalizada | Média | Leve | Adicionar indicação clara de regras por categoria no momento da seleção. |
| 5 | Inconsistência de posicionamento dos botões de ação (Salvar/Cancelar) em relação a padrões convencionais | Criar Viagem Personalizada | Alta | Leve | Padronizar hierarquia visual: ação primária à direita e secundária à esquerda. |
