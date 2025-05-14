# CDU001. Cadastrar Usuário

- **Ator principal**: Usuário visitante
- **Atores secundários**: Administradores do sistema 
- **Resumo**: usuário visitante cria uma conta no sistema com suas credênciais
- **Pré-condição**: usuário não pode utilizar credenciais já cadastradas no sistema
- **Pós-Condição**: usuário realiza seu cadastro com sucesso, define suas preferências e seleciona o tipo de conta

## Fluxo Principal
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 1 - O usuário visitante acessa o sistema, ná página de cadastro | |  
| 2 - O usuário visitante informa suas credenciais e seleciona o tipo de conta | |
| | 3 - O sistema verifica a existência das credenciais informadas pelo usuário |
| | 4 - O sistema registra as credenciais informadas pelo usuário e cria uma sessão |

## Fluxo Alternativo I - Usuário informa credenciais já registradas no sistema
| Ações do ator | Ações do sistema |
| :-----------------: |:-----------------: | 
|  | 1.1 - O sistema retorna uma mensagem de erro ao usuário informando que as credenciais informadas já estão registradas |  
| | 1.2 - O sistema disponibiliza ao usuário a opção de recuperação de senha |

## Fluxo Alternativo II - ...
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 2.1 - ... | |  
| | 2.2 - ... |  

> Obs. as seções a seguir apenas serão utilizadas na segunda unidade do PDSWeb (segundo orientações do gerente do projeto).

## Diagrama de Interação (Sequência ou Comunicação)

> Substituir pela imagem correspondente...

## Diagrama de Classes de Projeto

> Substituir pela imagem contendo as classes (modelo, visão e templates) que implementam o respectivo CDU...
