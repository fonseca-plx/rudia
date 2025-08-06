# CDU005. Criar Roteiro Personalizado

- **Ator principal**: Rudiero
- **Atores secundários**: - 
- **Resumo**: Elaboração de um roteiro de viagem completo por meio da escolha dos serviços disponiveis na aplicação
- **Pré-condição**: 
1. O Rudiero deve esta logado em sua conta
2. O Rudiero deve acessar a página de 'criar roteiro' na barra de navegação da aplicação
- **Pós-Condição**:
1. Roteiro é salvo na conta do Rudiero e persistido no sistema

## Fluxo Principal
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 0 - na tela inicial, o Rudiero clica no botão da barra de navegação 'criar roteiro' | - |  
| - | 1 - o sistema exibi a página de criação de roteiro e dá ao Rudeiro a opção de selecionar um roteiro pronto para personalizar ou iniciar do zero |
| 2 - o Rudiero seleciona a opção 'iniciar um novo roteiro' | - |
| - | 3 - o sistema exibi um formúlario das informações básicas para a criação do roteiro |
| 4 - o Rudiero preenche os campos e aperta em 'continuar' | - |
| - | 5 - o sistema exibi as etapas de escolha de serviços para a criação do roteiro |
| 6 - o Rudiero escolhe as opções de serviços que deseja para cada etapa de criação do roteiro e aperta em 'criar roteiro' | - |
| - | 7 - o sistema exibe as informações preenchidas pelo Rudiero e solicita a confirmação |
| 8 - o Rudiero confirma as informações | - |
| - | 9 - o novo roteiro é persistido no sistema e salvo na lista de roteiros do Rudiero |
| - | 10 - o sistema questiona ao Rudiero se este deseja que o novo roteiro fique visível (público) ou não (privado) à comunidade |
| 11 - o Rudiero opta por manter o roteiro visível | - |
| - | 12 - a lista de roteiros da comunidade é atualizada incluindo o novo roteiro |

## Fluxo Alternativo I - Personalizar roteiro sugerido
| Ações do ator | Ações do sistema |
| :-----------------: |:-----------------: | 
| 1.1 - durante a criação de roteiros rápidos (CDU 004), o Rudiero opta por personalizar um roteiro sugerido | - |
| - | 1.2 - o sistema carrega as informações do roteiro escolhido e espera que o Rudiero realize as alterações desejadas |
| 1.3 - o Rudiero realiza as alterações | - |
| - | 1.4 - o sistema exibe as informações preenchidas pelo Rudiero e solicita a confirmação (retorna ao passo 7) |

## Fluxo Alternativo II - Personalizar roteiro da comunidade
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 1.1.1 - na página de roteiros da comunidade, o Rudiero seleciona um roteiro e clica na opção 'personalizar' | - |  
| - | 1.1.2 - o sistema carrega as informações do roteiro escolhido e espera que o Rudiero realize as alterações desejadas |
| 1.1.3 - o Rudiero realiza as alterações | - |
| - | 1.1.4 - o sistema exibe as informações preenchidas pelo Rudiero e solicita a confirmação (retorna ao passo 7) | 

## Fluxo Alternativo III - Editar respostas
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 6.1 - o Rudiero opta por editar uma informação | - |  
| - | 6.2 - o sistema permite a edição da informação desejada (retorna ao passo 4) |

## Fluxo Alternativo IV - Manter roteiro privado
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 11.1 - o Rudiero opta por manter o roteiro privado | - |
| - | 11.2 - a lista de roteiros da comunidade permanece inalterada | 

> Obs. as seções a seguir apenas serão utilizadas na segunda unidade do PDSWeb (segundo orientações do gerente do projeto).

## Diagrama de Interação (Sequência)

![Diagrama de Sequência CDU 005 - Criar Roteiro Personalizado](diagrama_sequencia_cdu_005_etapa_1.png)

![Diagrama de Sequência CDU 005 - Criar Roteiro Personalizado](diagrama_sequencia_cdu_005_etapa_2.png)

![Diagrama de Sequência CDU 005 - Criar Roteiro Personalizado](diagrama_sequencia_cdu_005_etapa_3.png)

### [Documento Astah do Projeto Rudiá](../documento_projeto_rudia_astah/Documento_Projeto_Rudia.asta)

## Diagrama de Classes de Projeto

![Diagrama de Classes de Projeto CDU 005 - Criar Roteiro Personalizado](diagrama_classes_projeto_cdu_005.png)

### [Documento Astah do Projeto Rudiá](../documento_projeto_rudia_astah/Documento_Projeto_Rudia.asta)
