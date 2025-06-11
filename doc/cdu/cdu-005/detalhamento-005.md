# CDU005. Criar Roteiro Personalizado

- **Ator principal**: Membro
- **Atores secundários**: Parceiro 
- **Resumo**: Elaboração de roteiro personalizado a partir de sugestões de roteiros criados pelo sistema e roteiros criados pela comunidade 
- **Pré-condição**: O membro deve realizar buscas dentro das opções de serviços já registradas no sistema
- **Pós-Condição**: Roteiro criado com sucesso e salvo na lista de roteiros do membro

## Fluxo Principal
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 0 - na tela inicial, o membro seleciona no menu de navegação a opção 'criar roteiro' | - |  
| - | 1 - o sistema carrega a página de criação de roteiro e dá ao membro a opção de selecionar um roteiro pronto para personalizar ou iniciar do zero |
| 2 - o membro opta por iniciar um novo roteiro do zero | - |
| - | 3 - o sistema carrega o formulário de opções para criação do novo roteiro |
| 4 - o membro preenche o formulário com todas as informações necessárias à criação do novo roteiro | - |
| - | 5 - o sistema exibe as informações preenchidas pelo membro e solicita a confirmação |
| 6 - o membro confirma as informações | - |
| - | 7 - o novo roteiro é criado e salvo na lista de roteiros do membro |
| - | 8 - o sistema questiona ao membro se este deseja que o novo roteiro fique visível (público) ou não (privado) à comunidade |
| 9 - o membro opta por manter o roteiro visível | - |
| - | 10 - a lista de roteiros da comunidade é atualizada incluindo o novo roteiro |

## Fluxo Alternativo I - Personalizar roteiro sugerido
| Ações do ator | Ações do sistema |
| :-----------------: |:-----------------: | 
| 0.1 - durante a criação de roteiros rápidos (cdu 004), o membro opta por personalizar um roteiro sugerido | - |
| - | 0.2 - o sistema carrega as informações do roteiro escolhido e espera que o membro realize as alterações desejadas |
| 0.3 - o membro realiza as alterações | - |
| - | 0.4 - o sistema exibe as informações preenchidas pelo membro e solicita a confirmação (retorna ao passo 5) |

## Fluxo Alternativo II - Personalizar roteiro da comunidade
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 0.1.1 - na página de roteiros da comunidade, o membro seleciona um roteiro e clica na opção 'personalizar' | - |  
| - | 0.1.2 - o sistema carrega as informações do roteiro escolhido e espera que o membro realize as alterações desejadas |
| 0.1.3 - o membro realiza as alterações | - |
| - | 0.1.4 - o sistema exibe as informações preenchidas pelo membro e solicita a confirmação (retorna ao passo 5) | 

## Fluxo Alternativo III - Editar respostas
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 6.1 - o membro opta por editar uma informação | - |  
| - | 6.2 - o sistema permite a edição da informação desejada (retorna ao passo 4) |

## Fluxo Alternativo IV - Manter roteiro privado
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 9.1 - o membro opta por manter o roteiro privado | - |
| - | 9.2 - a lista de roteiros da comunidade permanece inalterada | 

> Obs. as seções a seguir apenas serão utilizadas na segunda unidade do PDSWeb (segundo orientações do gerente do projeto).

## Diagrama de Interação (Sequência ou Comunicação)

> Substituir pela imagem correspondente...

## Diagrama de Classes de Projeto

> Substituir pela imagem contendo as classes (modelo, visão e templates) que implementam o respectivo CDU...
