# CDU001. Realizar Auto Cadastro de Usuário

- **Ator principal**: Visitante
- **Atores secundários**: Administrador 
- **Resumo**: Visitante realiza auto cadastro no sistema
- **Pré-condição**: O visitante não pode realizar o cadastro fornecendo dados já cadastradas no sistema
- **Pós-Condição**: O visitante realiza seu cadastro com sucesso, tornando-se um membro

## Fluxo Principal
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 0 - na tela inicial, o visitante clica no botão 'entrar' | - |  
| - | 1 - o sistema exibe o modal de login e cadastro |
| 2 - o visitante clica no botão 'criar conta' | - |
| - | 3 - na tela de cadastro, o sistema solicita o preenchimento do campo 'e-mail' |
| 4 - o visitante preenche o campo 'e-mail' e clica em 'continuar' | - |
| - | 5 - o sistema solicita a criação de uma senha para a nova conta |
| 6 - o visitante preenche o campo 'senha' e clica em 'criar conta' | - |
| - | 7 - o cadastro é realizado e um e-mail de verificação é enviado ao e-mail informado pelo visitante |
| 8 - o visitante acessa seu e-mail e acessa o link para verificar sua conta | - |
| - | 9 - a conta é verificada e os dados do cliente são persistidos |

## Fluxo Alternativo I - E-mail já cadastrado
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| - | 5.1 - o sistema informa que o e-mail fornecido já está registrado e solicita um novo e-mail (retorna ao passo 4) |

## Fluxo Alternativo II - E-mail inválido
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| - | 5.2 - o sistema informa que o e-mail fornecido é inválido e solicita um novo e-mail (retorna ao passo 4) | 

## Diagrama de Interação (Sequência ou Comunicação)

> Substituir pela imagem correspondente...

## Diagrama de Classes de Projeto

> Substituir pela imagem contendo as classes (modelo, visão e templates) que implementam o respectivo CDU...
