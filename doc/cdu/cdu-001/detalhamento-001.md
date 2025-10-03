# CDU001. Criar Roteiro Personalizado

- **Ator principal**: rudiero
- **Atores secundários**: - 
- **Resumo**: Elaboração de um roteiro de viagem completo (hospedagem, lazer, serviços e transporte) por meio da escolha dos parceiros disponiveis na aplicação
- **Pré-condição**: 
1. O rudiero deve esta logado em sua conta
2. O rudiero deve acessar a página de 'criar roteiro' na barra de navegação da aplicação
- **Pós-Condição**:
1. Roteiro é salvo na conta do rudiero e persistido no sistema

## Fluxo Principal
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 0 - na tela inicial, o rudiero clica no botão da barra de navegação 'criar roteiro' | - |  
| - | 1 - O sistema exibe a página de criação de roteiro e dá ao Rudeiro a opção de selecionar roteiro "pronto para personalizar" ou "iniciar do zero" |
| 2 - O rudiero seleciona a opção "iniciar do zero" | - |
| - | 3 - o sistema exibe um formúlario com *informações básicas obrigatórias* para a criação do roteiro (cidade, data início/fim, número de adultos e crianças, faixa de preço, café da manhã incluso). E *informações opcionais* (pet-friendly, climatizado, espaço para fumantes, etc) |
| 4 - O rudiero preenche os campos e aperta em 'continuar' | - |
| - | 5 - o sistema exibe as opções de hospedagem que se encaixam no padrão escolhido pelo rudiero e mostra uma barra de arrasto perguntando-o qual seria o seu "raio de exploração" *(informação obrigatória)* com a seguinte descrição "Defina até quantos quilômetros ao redor da sua hospedaria você quer receber sugestões de passeios, atrações e experiências.", além de mostrar uma barra de busca de opções perguntando o que ele procura de lazer ao viajar (culturais, gastronômicos, de vida norturna, turiscos, momentos de relaxamento em spa, passeios aquáticos, mercados e shoppings, voltadas a família, parques temáticos, etc), ele deve escolher 5 opções *(que também são obrigatórias)*|
| 6 - o rudiero escolhe a sua opção de hospedagem, o raio de exploração e os seus interesses, depois submete as informações | - |
| - | 7 - O sistema irá apresentar um feedback do custo parcial da viagem até aquele momento e pergunta-lo como ele deseja se locomover durante a viagem: carro próprio, carro alugado, patinete, ônibus de viagem, vans de viagem, transporte público, uber.|
| 8 - o rudiero confirma a sua escolha de transporte *(caso o rudiero escolha as opções de transporte "uber, carro alugado, patinete ou transporte pessoal" o sistema irá avisa-lo que não irá considerar o transporte no custo do roteiro por se tratar de serviços terceiros e apenas irá mostrar a opção escolhida com o tempo de deslocamento médio de um local para o outro sem apresentar custo)* e submete as informações | - |
| - | 9 - O sistema atualiza o feedback do custo parcial da viagem e exibe um calendário com os dias de viagem (exceto check-in e check-out que estarão demarcados com uma cor de destaque). O usuário preenche as atividades escolhidas de lazer e gastronômicas, sendo elas alocadas em ordem nos dias e turnos livres até o penúltimo dia da viagem. Após o preenchimento dos horários desejados o rudiero aperta em "finalizar roteiro"|
| - | 10 - o sistema apresenta o custo total de viagem e pergunta ao rudiero se ele deseja que o novo roteiro fique visível em seu perfil para outros viajantes (público) ou não (privado)|
| 11 - o rudiero opta por manter o roteiro visível | - |
| - | 12 - O sistema salva o roteiro no banco de dados ligando-o ao rudiero e apresenta o roteiro em seu perfil |

## Fluxo Alternativo I - Personalizar roteiro sugerido
| Ações do ator | Ações do sistema |
| :-----------------: |:-----------------: | 
| 1.1 - durante a criação de roteiros rápidos (CDU 004), o rudiero opta por personalizar um roteiro sugerido | - |
| - | 1.2 - o sistema carrega as informações do roteiro escolhido e espera que o rudiero realize as alterações desejadas |
| 1.3 - o rudiero realiza as alterações | - |
| - | 1.4 - o sistema exibe as informações preenchidas pelo rudiero e solicita a confirmação (retorna ao passo 7) |

## Fluxo Alternativo II - Personalizar roteiro da comunidade
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 1.1.1 - na página de roteiros da comunidade, o rudiero seleciona um roteiro e clica na opção 'personalizar' | - |  
| - | 1.1.2 - o sistema carrega as informações do roteiro escolhido e espera que o rudiero realize as alterações desejadas |
| 1.1.3 - o rudiero realiza as alterações | - |
| - | 1.1.4 - o sistema exibe as informações preenchidas pelo rudiero e solicita a confirmação (retorna ao passo 7) | 

## Fluxo Alternativo III - Editar respostas
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 6.1 - o rudiero opta por editar uma informação | - |  
| - | 6.2 - o sistema permite a edição da informação desejada (retorna ao passo 4) |

## Fluxo Alternativo IV - Manter roteiro privado
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 11.1 - o rudiero opta por manter o roteiro privado | - |
| - | 11.2 - a lista de roteiros da comunidade permanece inalterada | 

## Fluxo Alternativo V - Não possuem hospedagens no local escolhido
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| - | - |
| - | - | 

## Fluxo Alternativo V - Não possuem opções de lazer no raio escolhido
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| - | - |
| - | - | 

## Fluxo Alternativo V - Não foram escolhidos 5 interesses obrigatórios
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| - | - |
| - | - | 

## Fluxo Alternativo V - rudiero para de preencher roteiro no meio do processo
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| - | - |
| - | - | 

> Obs. as seções a seguir apenas serão utilizadas na segunda unidade do PDSWeb (segundo orientações do gerente do projeto).

## Diagrama de Interação (Sequência)

![Diagrama de Sequência CDU 005 - Criar Roteiro Personalizado](diagrama_sequencia_cdu_001_etapa_1.png)

![Diagrama de Sequência CDU 005 - Criar Roteiro Personalizado](diagrama_sequencia_cdu_001_etapa_2.png)

![Diagrama de Sequência CDU 005 - Criar Roteiro Personalizado](diagrama_sequencia_cdu_001_etapa_3.png)

### [Documento Astah do Projeto Rudiá](../documento_projeto_rudia_astah/Documento_Projeto_Rudia.asta)

## Diagrama de Classes de Projeto

![Diagrama de Classes de Projeto CDU 005 - Criar Roteiro Personalizado](diagrama_classes_projeto_cdu_001.png)

### [Documento Astah do Projeto Rudiá](../documento_projeto_rudia_astah/Documento_Projeto_Rudia.asta)
