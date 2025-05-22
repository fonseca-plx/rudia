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

## Fluxo Alternativo III - E-mail de verificação não recebido
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 8.1 - o visitante acessa seu e-mail e não identifica o e-mail de verificação de conta | - |  
| - | 8.2 - na tela de cadastro é exibida a opção de enviar novamente o e-mail de verificação |
| 8.3 - o visitante clica na opção 'enviar novo e-mail' | - |
| - | 8.4 - um novo e-mail é enviado para o e-mail informado (retorna ao passo 7) |  

## Fluxo Alternativo IV - Conta não verificada
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 8.5 o visitante não realiza a verificação da sua conta por meio do link enviado para seu e-mail  | - |  
| - | 8.6 - os dados são persistidos e a conta permanece pendente de verificação |

> Obs. as seções a seguir apenas serão utilizadas na segunda unidade do PDSWeb (segundo orientações do gerente do projeto).

## Diagrama de Interação (Sequência ou Comunicação)

> Substituir pela imagem correspondente...

## Diagrama de Classes de Projeto

> Substituir pela imagem contendo as classes (modelo, visão e templates) que implementam o respectivo CDU...
