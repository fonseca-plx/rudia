# CDU002. Analisar Proposta de Parceria

- **Ator principal**: Administrador
- **Atores secundários**: -
- **Resumo**: Analisar propostas de novos usuários visitantes para a criação de perfil de parceiro na aplicação.
- **Pré-condição**: O usuário visitante enviar uma proposta de parceria.
- **Pós-Condição**: A proposta é aceita e a conta é criada na aplicação.

## Fluxo Principal
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 0 - No perfil, o administrador acessa a aba de propostas emitidas | |  
| | 1 - O sistema apresenta as propostas de parceria emitidas por novos usuários |
| 2 - O administrador visualiza uma proposta | |
| | 3 - O sistema apresenta os dados da proposta fornecida pelo visitante |
| 4 - O administrador analisa a proposta | |
| 5 - O administrador aceita a proposta | |
| | 6 - O sistema emiti um e-mail de confirmação para o usuário da proposta |
| | 7 - O sistema persiste os dados do usuário e cria a conta de usuário parceiro |

## Fluxo Alternativo I - Dados Fornecidos Incorretos
| Ações do ator | Ações do sistema |
| :-----------------: |:-----------------: | 
| | 3.1 - O sistema apresenta os dados da proposta com o alerta de dados inválidos ou inexistentes |  
| | 3.2 - O sistema solicita a confirmação do administrador para emitir o e-mail para o usuário da proposta corrigir os dados ou recursa a proposta (direcionado para 5.1) |
| 3.3 - O administrador confirma a emissão do e-mail | |
| | 3.4 - O sistema emiti o e-mail para o usuário da proposta corrigir os dados |

## Fluxo Alternativo II - Dados Fornecidos Já Persistidos
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| | 1.1 - O sistema emiti um e-mail para o usuário da proposta informando que os dados informados já foram cadastrados. |  

## Fluxo Alternativo III - Proposta Recusada
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 5.1 - O administrador recusa a proposta | |  
| | 5.2 - O sistema solicita ao administrador o motivo da recusa |
| 5.3 - O administrador informa o motivo da recusa |
| | 5.4 - O sistema emiti um e-mail de recusa para o usuário da proposta com o motivo informado pelo administrador |

> Obs. as seções a seguir apenas serão utilizadas na segunda unidade do PDSWeb (segundo orientações do gerente do projeto).

## Diagrama de Interação (Sequência ou Comunicação)

> Substituir pela imagem correspondente...

## Diagrama de Classes de Projeto

> Substituir pela imagem contendo as classes (modelo, visão e templates) que implementam o respectivo CDU...