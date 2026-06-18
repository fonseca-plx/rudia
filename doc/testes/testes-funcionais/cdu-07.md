# 📌 Testes Funcionais - CDU 07 - Auto Cadastro de Rudiero

## 📋 Tabela de Testes Planejados

| Nome de usuário | Nome | Email | Senha | Confirmação de senha | Resultado Esperado | Status | Observação |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| anasilva | Ana Silva | ana@email.com | SenhaForte1! | SenhaForte1! | Cadastro realizado com sucesso. | ✅ Bem Sucedido | Fluxo executado com sucesso |
| joaopaulo | João Paulo | joao@email.com | SenhaForte1! | SenhaForte1! | Erro (Nome de usuário já está em uso). | ✅ Bem Sucedido | Não é realizado o cadastro, erro de username já em uso |
| mariacosta | Maria Costa | ana@email.com | SenhaForte1! | SenhaForte1! | Erro (E-mail já cadastrado). | ✅ Bem Sucedido | Não é realizado o cadastro, erro de email já em uso |
| alex_valido | Al | alex@email.com | SenhaForte1! | SenhaForte1! | Erro (Nome não atinge limite mínimo). | ✅ Bem Sucedido | Interface mostra que o nome deve ter no mínimo 3 caracteres |
| beto | Beto Carlos | beto@email.com | SenhaForte1! | SenhaForte1! | Erro (Nome de usuário não atinge limite mínimo). | ✅ Bem Sucedido | Interface mostra que o username deve ter no mínimo 5 caracteres |
| username12345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890 | Nome Válido | teste@email.com | SenhaForte1! | SenhaForte1! | Erro (Nome de usuário excedeu limite). | ✅ Bem Sucedido | Interface mostra que o username deve ter no máximo 150 caracteres |
| carlos_b | Carlos B. | carlos@email.com | Senha@1 | Senha@1 | Erro (Senha não atinge limite mínimo). | ✅ Bem Sucedido | Interface mostra que a senha deve ter no mínimo 8 caracteres |
| carlos_b | Carlos B. | carlos@email.com | senhafraca1 | senhafraca1 | Erro (Senha fora do padrão exigido). | ✅ Bem Sucedido | Interface mostra que a senha não possui o padrão para ser considerada forte |
| diana_t | Diana T. | diana@email.com | SenhaForte1! | SenhaForte2@ | Erro (Senhas não coincidem). | ✅ Bem Sucedido | Interface mostra que as senhas não conhecidem |
| Vazio | UI Teste | ui@email.com | SenhaForte1! | SenhaForte1! | Erro (Nome de usuário é obrigatório). | ✅ Bem Sucedido | Interface mostra que username é obrigatório |
| uiteste | Vazio | ui@email.com | SenhaForte1! | SenhaForte1! | Erro (Nome é obrigatório). | ✅ Bem Sucedido | Interface mostra que nome é obrigatório |
| uiteste | UI Teste | Vazio | SenhaForte1! | SenhaForte1! | Erro (E-mail é obrigatório). | ✅ Bem Sucedido | Interface mostra que email é obrigatório |
| uiteste | UI Teste | ui@email.com | Vazio | SenhaForte1! | Erro (Senha é obrigatória). | ✅ Bem Sucedido | Interface mostra que senha é obrigatória |
| uiteste | UI Teste | ui@email.com | SenhaForte1! | Vazio | Erro (Confirmação obrigatória/Senhas não coincidem). | ✅ Bem Sucedido | Interface mostra que deve ser confirmada a senha |
