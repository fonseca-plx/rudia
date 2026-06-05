# 1 Introdução

Este documento reúne os casos de teste elaborados para validar os principais fluxos da aplicação Rudiá, desenvolvida no contexto do PDS Corporativo. Os testes aqui descritos abrangem diferentes casos de uso da aplicação, com o objetivo de assegurar que cada funcionalidade opere conforme os requisitos definidos.

Cada caso de teste inclui informações detalhadas sobre o cenário a ser avaliado, os dados de entrada necessários e resultados esperados.

## 1.1 Visão geral

O documento foi estruturado para garantir clareza e facilitar a consulta aos testes da aplicação Rudiá. Ele apresenta a introdução ao propósito dos testes, uma visão geral dos critérios de seleção dos casos de uso e, por fim, os testes funcionais com seus respectivos cenários, dados e resultados esperados, servindo como referência para as equipes de desenvolvimento e qualidade. <br> <br>
|-🗂️ **1 Introdução** <br>
| |- 📑 1.1 Visão geral <br>
|- 🗂️ **2 Histórico de Revisões** <br>
|- 🗂️ **3 Sumário de Teste por CDU** <br>

## Histórico de Revisões

|    Data    | Versão |            Descrição            |      Autores      |
| :--------: | :----: | :-----------------------------: | :---------------: |
| 20/04/2026 | 1.0 | Versão inicial | André, Isaac, João Vitor, Lucas, Marcos e Pedro |
| 05/06/2026 | 2.0 | Cobertura de Teste | João Vitor |

## Sumário

* [CDU 01 - Criar Viagem Personalizada](./cdus/cdu-01.md)
* [CDU 03 - Submeter Proposta de Serviço](./cdus/cdu-03.md)
* [CDU 18 - Montar Cronograma de Viagem](./cdus/cdu-18.md)
* [CDU 19 - Gerenciar Minhas Viagens](./cdus/cdu-19.md)

## Testes Funcionais

### CDU 004 - Submeter Proposta de Parceria

#### Fluxo Principal

| Nome                | Nome de usuário       | Senha          | Confirmação de senha   | Email                      | Telefone         | Estado   | Cidade    | CNPJ            | Resultado Esperado                                  | Resultado Obtido   | Situação   |
|:--------------------|:----------------------|:---------------|:-----------------------|:---------------------------|:-----------------|:---------|:----------|:----------------|:----------------------------------------------------|:-------------------|:-----------|
| brisadomar          | Hotel Brisa do Mar    | SenhaForte123! | SenhaForte123!         | contato@brisadomar.com     | 84999999999      | RN       | Natal     | 97321847000100  | Cadastro realizado com sucesso.                     | -                  | -          |
| bomgostorestaurante | Restaurante Bom Gosto | SenhaForte123! | SenhaForte123!         | contato@bomgosto.com       | -                | RN       | Natal     | 57964232000187  | Cadastro realizado com sucesso.                     | -                  | -          |
| brisadomar          | Hotel Brisa do Mar    | SenhaForte123! | SenhaForte123!         | atendimento@brisadomar.com | -                | RN       | Natal     | 10219444000176  | Erro (nome de usuário em uso).                      | -                  | -          |
| brisadomar2         | Hotel Brisa do Mar    | SenhaForte123! | SenhaForte123!         | contato@brisadomar.com     | -                | RN       | Natal     | 5256573000102   | Erro (e-mail em uso).                               | -                  | -          |
| buggytour           | Buggy Tour Passeios   | SenhaForte123! | SenhaForte123!         | contatobuggytour.com       | -                | RN       | Natal     | 90178186000166  | Erro de validação de e-mail.                        | -                  | -          |
| brisadomar2         | Hotel Brisa do Mar    | SenhaForte123! | SenhaForte123!         | atendimento@brisadomar.com | -                | RN       | Natal     | 97321847000100  | Erro (CNPJ em uso).                                 | -                  | -          |
| buggytour           | Buggy Tour Passeios   | SenhaForte123! | SenhaForte123!         | contato@buggytour.com      | -                | RN       | Natal     | 123456780001000 | Erro (CNPJ excedeu limite).                         | -                  | -          |
| buggytour           | Buggy Tour Passeios   | SenhaForte123! | SenhaForte321!         | contato@buggytour.com      | -                | RN       | Natal     | 90178186000166  | Erro (Senhas não coincidem).                        | -                  | -          |
| buggytour           | Buggy Tour Passeios   | SenhaForte123! | SenhaForte123!         | contato@buggytour.com      | 84999999999      | RN       | Natal     | 90178186000166  | Erro (Telefone em uso).                             | -                  | -          |
| buggytour           | Buggy Tour Passeios   | SenhaForte123! | SenhaForte123!         | contato@buggytour.com      | 1199999999999999 | RN       | Natal     | 90178186000166  | Erro (Telefone excedeu limite).                     | -                  | -          |
| buggytour           | Buggy Tour Passeios   | SenhaForte123! | SenhaForte123!         | contato@buggytour.com      | -                | HL       | Natal     | 90178186000166  | Erro (Estado inválido).                             | -                  | -          |
| buggytour           | Buggy Tour Passeios   | SenhaForte123! | SenhaForte123!         | contato@buggytour.com      | -                | RN       | São Paulo | 90178186000166  | Erro (Cidade não pertence ao estado).               | -                  | -          |
| -                   | Buggy Tour Passeios   | SenhaForte123! | SenhaForte123!         | contato@buggytour.com      | 84998877556      | RN       | Natal     | 90178186000166  | Erro (Nome é obrigatório)                           | -                  | -          |
| buggytour           | -                     | SenhaForte123! | SenhaForte123!         | contato@buggytour.com      | 84998877556      | RN       | Natal     | 90178186000166  | Erro (Nome de usuário é obrigatório)                | -                  | -          |
| buggytour           | Buggy Tour Passeios   | -              | SenhaForte123!         | contato@buggytour.com      | 84998877556      | RN       | Natal     | 90178186000166  | Erro (Senha é obrigatória)                          | -                  | -          |
| buggytour           | Buggy Tour Passeios   | SenhaForte123! | -                      | contato@buggytour.com      | 84998877556      | RN       | Natal     | 90178186000166  | Erro (Confirmação obrigatória/Senhas não coincidem) | -                  | -          |
| buggytour           | Buggy Tour Passeios   | SenhaForte123! | SenhaForte123!         | -                          | 84998877556      | RN       | Natal     | 90178186000166  | Erro (Email é obrigatório)                          | -                  | -          |
| buggytour           | Buggy Tour Passeios   | SenhaForte123! | SenhaForte123!         | contato@buggytour.com      | 84998877556      | -        | Natal     | 90178186000166  | Erro (Estado é obrigatório)                         | -                  | -          |
| buggytour           | Buggy Tour Passeios   | SenhaForte123! | SenhaForte123!         | contato@buggytour.com      | 84998877556      | RN       | -         | 90178186000166  | Erro (Cidade é obrigatória)                         | -                  | -          |
| buggytour           | Buggy Tour Passeios   | SenhaForte123! | SenhaForte123!         | contato@buggytour.com      | 84998877556      | RN       | Natal     | -               | Erro (CNPJ é obrigatório)                           | -                  | -          |

### CDU 005 - Analisar Proposta de Serviço

#### Fluxo Principal

| Entrada 1 (Acesso/Fila) | Entrada 2 (Seleção/Visualização) | Entrada 3 (Ação do Admin) | Entrada 4 (Motivo Rejeição) | Entrada 5 (Confirmação/Ambiente) | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Perfil Administrador autenticado. Fila possui propostas. | Proposta P1 selecionada. Dados do serviço íntegros. | Botão "Aprovar" acionado. | N/A (Campo oculto ou não exigido). | Confirmar Operação (SMTP ativo). | Status da P1 alterado para 'aprovado'. Serviço disponibilizado e e-mail de sucesso enviado. |
| Perfil Administrador autenticado. Fila possui propostas. | Proposta P2 selecionada. Dados renderizados íntegros. | Botão "Recusar" acionado. | "A infraestrutura relatada não atende aos padrões de segurança ISO..." | Confirmar Operação (SMTP ativo). | Status da P2 alterado para 'recusado'. E-mail enviado contendo o texto da Entrada 4 na íntegra. |
| Perfil Administrador autenticado. Fila possui propostas. | Proposta P3 selecionada. Dados renderizados íntegros. | Botão "Recusar" acionado. | [Vazio] | Confirmar Operação. | Transação abortada. Erro: "Motivo da rejeição é obrigatório". Status permanece 'em análise'. |
| Perfil Usuário Parceiro autenticado (Autor). | Tentativa de acesso direto à URL administrativa. | N/A | N/A | N/A | Acesso negado. Erro HTTP 403 (Forbidden) / Redirecionamento de segurança. |
| Perfil Administrador autenticado. Fila Vazia. | N/A (Nenhuma proposta listada). | N/A | N/A | N/A | Exibição de mensagem: "Não há serviços em análise no momento". Interações inativadas. |
| Perfil Administrador autenticado. Fila possui propostas. | Proposta P4 selecionada. Dados exibidos. | Botão "Aprovar" acionado. | Inserção por manipulação de DOM de texto em campo oculto. | Confirmar Operação. | Status da P4 alterado para 'aprovado'. Texto injetado indevidamente ignorado pelo back-end. |
| Perfil Administrador autenticado. Fila possui propostas. | Proposta P5 selecionada. | Botão "Recusar" acionado. | Texto inserido com 10.000 caracteres (excesso de limite). | Confirmar Operação. | Erro de validação de limite. Sistema impede falha de BD e avisa sobre limite de caracteres. |
| Perfil Administrador autenticado. Fila possui propostas. | P6 já aprovada em outra aba simultaneamente. | Botão "Aprovar" acionado. | N/A | Confirmar Operação. | Erro de Concorrência. Rejeição da requisição por alteração prévia de status. Lista é atualizada. |
| Perfil Administrador autenticado. Fila possui propostas. | Proposta P7 selecionada. | Botão "Aprovar" acionado. | N/A | Confirmar Operação. Falha simulada no SMTP. | Status alterado para 'aprovado'. Erro de e-mail não reverte aprovação; gera alerta para retentativa. |

### CDU 007 - Auto Cadastro

#### Fluxo Principal

| Nome de usuário | Nome | Email | Senha | Confirmação de senha | Resultado Esperado | Resultado Obtido | Situação |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| anasilva | Ana Silva | ana@email.com | SenhaForte1! | SenhaForte1! | Cadastro realizado com sucesso. | - | - |
| joaopaulo | João Paulo | joao@email.com | SenhaForte1! | SenhaForte1! | Erro (Nome de usuário já está em uso). | - | - |
| mariacosta | Maria Costa | ana@email.com | SenhaForte1! | SenhaForte1! | Erro (E-mail já cadastrado). | - | - |
| alex_valido | Al | alex@email.com | SenhaForte1! | SenhaForte1! | Erro (Nome não atinge limite mínimo). | - | - |
| beto | Beto Carlos | beto@email.com | SenhaForte1! | SenhaForte1! | Erro (Nome de usuário não atinge limite mínimo). | - | - |
| username12345678 | Nome Válido | teste@email.com | SenhaForte1! | SenhaForte1! | Erro (Nome de usuário excedeu limite). | - | - |
| carlos_b | Carlos B. | carlos@email.com | Senha@1 | Senha@1 | Erro (Senha não atinge limite mínimo). | - | - |
| carlos_b | Carlos B. | carlos@email.com | senhafraca1 | senhafraca1 | Erro (Senha fora do padrão exigido). | - | - |
| diana_t | Diana T. | diana@email.com | SenhaForte1! | SenhaForte2@ | Erro (Senhas não coincidem). | - | - |
| Vazio | UI Teste | ui@email.com | SenhaForte1! | SenhaForte1! | Erro (Nome de usuário é obrigatório). | - | - |
| uiteste | Vazio | ui@email.com | SenhaForte1! | SenhaForte1! | Erro (Nome é obrigatório). | - | - |
| uiteste | UI Teste | Vazio | SenhaForte1! | SenhaForte1! | Erro (E-mail é obrigatório). | - | - |
| uiteste | UI Teste | ui@email.com | Vazio | SenhaForte1! | Erro (Senha é obrigatória). | - | - |
| uiteste | UI Teste | ui@email.com | SenhaForte1! | Vazio | Erro (Confirmação obrigatória/Senhas não coincidem). | - | - |

### CDU 008 - Abrir Sessão

#### Fluxo Principal

| Username | Senha | Resultado Esperado | Resultado Obtido | Situação |
| -------- | ----- | ------------------ | ---------------- | -------- |
| usuarioTeste | SenhaForte123! | Autenticação realizada com sucesso e uma nova sessão é iniciada | - | - |
|  | SenhaForte123! | Erro (Campo de username vazio) | - | - |
| usuarioTeste |  | Erro (Campo de senha vazio) | - | - |
|  |  | Erro (Campos de senha e username vazios) | - | - |
