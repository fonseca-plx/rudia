# CDU001. Criar Roteiro Personalizado

- **Ator principal**: Rudiero
- **Atores secundários**: -
- **Resumo**: Elaboração de um roteiro de viagem completo a partir da seleção de serviços (hospedagem, lazer, alimentação e transporte) oferecidos pelos parceiros disponíveis na aplicação.
- **Pré-condição**:
1. O Rudiero deve estar logado em sua conta.
2. O Rudiero deve acessar a página **Criar roteiro** na barra de navegação da aplicação.
- **Pós-condição**:
1. O roteiro é salvo na conta do Rudiero e persistido no sistema.

## Fluxo Principal
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 0 - Na tela inicial, o Rudiero clica no botão da barra de navegação **Criar Roteiro** | - |
| - | 1 - O sistema exibe um formulário com as *informações básicas obrigatórias* para a criação do roteiro: cidade destino, data de ida e volta e número de viajantes |
| 2 - O Rudiero preenche os campos e clica no ícone '✅' para continuar | - |
| - | 3 - O sistema inicia a primeira etapa na barra de progresso, hospedagem, e exibe as opções dessa categoria de serviço que se encaixam nas informações preenchidas pelo Rudiero |
| 4 - O Rudiero escolhe sua opção, limitada a uma, e clica em **Avançar**, na barra de progresso | - |
| - | 5 - O sistema avança a barra de progresso para a etapa 'Lazer' e exibe os serviços condizentes |
| 6 - O Rudiero seleciona uma ou mais opções que deseja incluir no roteiro e clica em **Avançar** | - |
| - | 7 - O sistema atualiza a barra de progresso para a etapa 'alimentação' e exibe os serviço desta categoria |
| 8 - O Rudiero seleciona um ou mais serviços de alimentação e avança para a última etapa clicando no botão| - |
| - | 9 - O sistema entra na última etapa, 'transporte', e retorna os seus serviços disponíveis |
| 10 - O Rudiero escolhe no máximo um serviço de transporte e clica em **Avançar** | - |
| - | 11 - O sistema exibe um modal para o salvamento do roteiro, fornecendo os campos de Nome, Descrição e Visibilidade |
| 12 - O Rudiero preence os campos, seleciona uma das duas visibilidades ('privado' ou 'público' para o roteiro) e clica em **salvar**| - |
| - | 13 - O sistema persiste o roteiro criado pelo Rudiero, redireciona-o para a tela do roteiro recém-criado e exibe um pop-up com uma mensagem de sucesso |


## Fluxo Alternativo I - 
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| - | - |

## Diagrama de Interação (Sequência)

![Diagrama de Sequência CDU 005 - Criar Roteiro Personalizado](diagrama_sequencia_cdu_001_etapa_1.png)

![Diagrama de Sequência CDU 005 - Criar Roteiro Personalizado](diagrama_sequencia_cdu_001_etapa_2.png)

![Diagrama de Sequência CDU 005 - Criar Roteiro Personalizado](diagrama_sequencia_cdu_001_etapa_3.png)

### [Documento Astah do Projeto Rudiá](../documento_projeto_rudia_astah/Documento_Projeto_Rudia.asta)

## Diagrama de Atividade
![Diagrama de Atividade CDU 001 - Montar Cronograma](diagrama_atividade_cdu_001.png)

## Diagrama de Classes de Projeto

![Diagrama de Classes de Projeto CDU 005 - Criar Roteiro Personalizado](diagrama_classes_projeto_cdu_001.png)

### [Documento Astah do Projeto Rudiá](../documento_projeto_rudia_astah/Documento_Projeto_Rudia.asta)
