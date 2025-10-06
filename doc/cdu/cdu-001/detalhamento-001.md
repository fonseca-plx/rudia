
# CDU001. Criar Roteiro Personalizado

- **Ator principal**: Rudiero
- **Atores secundários**: -
- **Resumo**: Elaboração de um roteiro de viagem completo (hospedagem, lazer, serviços e transporte) por meio da escolha dos parceiros disponíveis na aplicação.
- **Pré-condição**:
1. O Rudiero deve estar logado em sua conta.
2. O Rudiero deve acessar a página de 'criar roteiro' na barra de navegação da aplicação.
- **Pós-condição**:
1. O roteiro é salvo na conta do Rudiero e persistido no sistema.

## Fluxo Principal
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 0 - Na tela inicial, o Rudiero clica no botão da barra de navegação **Criar Roteiro** -> **Criar Roteiro Personalizado** -> **Criar Novo Roteiro** | - |
| - | 1 - O sistema exibe um formulário com *informações básicas obrigatórias* para a criação do roteiro (cidade destino, data de início/fim, número de viajantes, faixa de preço) |
| 2 - O Rudiero preenche os campos e clica em **Continuar** | - |
| - | 3 - O sistema exibe as opções de hospedagem que se encaixam no padrão escolhido pelo Rudiero e mostra uma barra de arrasto perguntando qual seria o seu "raio de exploração" (*informação obrigatória*), com a seguinte descrição: "Defina até quantos quilômetros ao redor da sua hospedagem você quer receber sugestões de passeios, atrações e experiências." |
| 4 - O Rudiero escolhe sua opção de hospedagem e o raio de exploração, depois clica em **Continuar** | - |
| - | 5 - O sistema apresenta um feedback do custo parcial da viagem até aquele momento e solicita o meio de transporte desejado para ida e volta: carro próprio, carro alugado, ônibus de viagem, vans de viagem, transporte público, Uber, etc. |
| 6 - O Rudiero escolhe as opções de transporte *(OBS1.: caso o Rudiero escolha as opções de transporte como Uber ou transporte pessoal, o sistema avisará que não considerará o transporte no custo do roteiro por se tratar de serviços com alta varianção de preço e que a escolha será registrada apenas para exibição no roteiro; OBS2.: para opções de transportes como onibus ou avião, o sistema avisará que o Rudiero deverá escolher novos serviços para deslocamento: até o local de embarque (origem → terminal/aeroporto) e do local de desembarque até a hospedagem.)* e clica em **Continuar** | - |
| - | 7 - O sistema atualiza o feedback do custo parcial da viagem e solicita que o Rudiero escolha as preferências de lazer durante a viagem (culturais, de vida noturna, turísticos, momentos de relaxamento em spa, passeios aquáticos, mercados e shoppings, voltados à família, parques temáticos, etc). O Rudiero deve escolher, obrigatoriamente, pelo menos 5 opções. |
| 8 - Após selecionar os filtros de sua preferências, o Rudiero *confirma a escolha* e prossegue para a escolha dos serviços de lazer. | - |
| - | 9 - O sistema exibi os serviços de lazer compatíveis com as características escolhidas pelo Rudiero. |
| 10 - O Rudiero escolhe as opções de lazer e clica em **Continuar** | - |
| - | 11 - O sistema atualiza o feedback do custo parcial da viagem e solicita que o Rudiero escolha as preferências de alimentação durante a viagem (culinária japonesa, churrascarias, fast food, bares e vinícolas, cafeterias, culinária internacional, restaurantes à beira-mar, mercados e feirinhas locais, ambientes familiares, vida noturna gastronômica, entre outros). O Rudiero deve escolher, obrigatoriamente, pelo menos 5 opções. |
| 12 - Após selecionar os filtros de sua preferências, o Rudiero *confirma a escolha* e prossegue para a escolha dos serviços de alimentação. | - |
| - | 13 - O sistema exibi os serviços de alimentação compatíveis com as características escolhidas pelo Rudiero. |
| 14 - O Rudiero escolhe as opções de alimentação e clica em **Continuar** | - | 
| - | 15 - O sistema solicita ao Rudiero um nome e descrição para o roteiro criado |
| 16 - O Rudiero informa o nome e descrição para o roteiro e clica em **Finalizar Roteiro** |
| - | 17 - O sistema persiste o roteiro criado pelo Rudiero, redireciona-o para a tela do roteiro recém-criado e exibe um pop-up com a mensagem de sucesso informando a conclusão do processo de criação do roteiro. |


## Fluxo Alternativo I - Personalizar roteiro sugerido
| Ações do ator | Ações do sistema |
| :-----------------: |:-----------------: | 
| 1.1 - Durante a criação de roteiros rápidos (CDU 004), o rudiero opta por personalizar um roteiro sugerido | - |
| - | 1.2 - O sistema carrega as informações do roteiro escolhido e aguarda que o rudiero faça as alterações desejadas |
| 1.3 - O rudiero faz as alterações | - |
| - | 1.4 - O sistema exibe as informações preenchidas pelo rudiero e solicita a confirmação (retorna ao passo 7) |

## Fluxo Alternativo II - Personalizar roteiro da comunidade
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 1.1.1 - Na página de roteiros da comunidade, o rudiero seleciona um roteiro e clica na opção 'personalizar' | - |
| - | 1.1.2 - O sistema carrega as informações do roteiro escolhido e aguarda que o rudiero faça as alterações desejadas |
| 1.1.3 - O rudiero faz as alterações | - |
| - | 1.1.4 - O sistema exibe as informações preenchidas pelo rudiero e solicita a confirmação (retorna ao passo 7) |

## Fluxo Alternativo III - Editar respostas
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 6.1 - O rudiero opta por editar uma informação | - |
| - | 6.2 - O sistema permite a edição da informação desejada (retorna ao passo 4) |

## Fluxo Alternativo IV - Manter roteiro privado
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 11.1 - O rudiero opta por manter o roteiro privado | - |
| - | 11.2 - A lista de roteiros da comunidade permanece inalterada |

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

> Obs.: as seções a seguir apenas serão utilizadas na segunda unidade do PDSWeb (segundo orientações do gerente do projeto).

## Diagrama de Interação (Sequência)


![Diagrama de Sequência CDU 005 - Criar Roteiro Personalizado](diagrama_sequencia_cdu_001_etapa_1.png)

![Diagrama de Sequência CDU 005 - Criar Roteiro Personalizado](diagrama_sequencia_cdu_001_etapa_2.png)

![Diagrama de Sequência CDU 005 - Criar Roteiro Personalizado](diagrama_sequencia_cdu_001_etapa_3.png)

### [Documento Astah do Projeto Rudiá](../documento_projeto_rudia_astah/Documento_Projeto_Rudia.asta)

## Diagrama de Classes de Projeto

![Diagrama de Classes de Projeto CDU 005 - Criar Roteiro Personalizado](diagrama_classes_projeto_cdu_001.png)

### [Documento Astah do Projeto Rudiá](../documento_projeto_rudia_astah/Documento_Projeto_Rudia.asta)
