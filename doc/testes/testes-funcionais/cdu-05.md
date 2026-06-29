# 📌 Testes Funcionais - CDU 05 - Analisar Proposta de Serviço

## 📋 Tabela de Testes Planejados

| Acesso/Fila | Seleção/Visualização | Ação do Admin | Motivo Rejeição | Confirmação/Ambiente | Resultado Esperado | Status | Observação |
|-------------|----------------------|---------------|-----------------|----------------------|--------------------|--------|------------|
| Perfil Administrador autenticado. Fila possui propostas. | Proposta P1 selecionada. Dados do serviço íntegros. | Botão "Aprovar" acionado. | N/A (Campo oculto ou não exigido). | Confirmar Operação (SMTP ativo). | Status da P1 alterado para 'aprovado'. Serviço disponibilizado e e-mail de sucesso enviado. | - | - |
| Perfil Administrador autenticado. Fila possui propostas. | Proposta P2 selecionada. Dados renderizados íntegros. | Botão "Recusar" acionado. | "A infraestrutura relatada não atende aos padrões de segurança ISO..." | Confirmar Operação (SMTP ativo). | Status da P2 alterado para 'recusado'. E-mail enviado contendo o texto da Entrada 4 na íntegra. | - | - |
| Perfil Administrador autenticado. Fila possui propostas. | Proposta P3 selecionada. Dados renderizados íntegros. | Botão "Recusar" acionado. | [Vazio] | Confirmar Operação. | Transação abortada. Erro: "Motivo da rejeição é obrigatório". Status permanece 'em análise'. | - | - |
| Perfil Usuário Parceiro autenticado (Autor). | Tentativa de acesso direto à URL administrativa. | N/A | N/A | N/A | Acesso negado. Erro HTTP 403 (Forbidden) / Redirecionamento de segurança. | - | - |
| Perfil Administrador autenticado. Fila Vazia. | N/A (Nenhuma proposta listada). | N/A | N/A | N/A | Exibição de mensagem: "Não há serviços em análise no momento". Interações inativadas. | - | - |
| Perfil Administrador autenticado. Fila possui propostas. | Proposta P4 selecionada. Dados exibidos. | Botão "Aprovar" acionado. | Inserção por manipulação de DOM de texto em campo oculto. | Confirmar Operação. | Status da P4 alterado para 'aprovado'. Texto injetado indevidamente ignorado pelo back-end. | - | - |
| Perfil Administrador autenticado. Fila possui propostas. | Proposta P5 selecionada. | Botão "Recusar" acionado. | Texto inserido com 10.000 caracteres (excesso de limite). | Confirmar Operação. | Erro de validação de limite. Sistema impede falha de BD e avisa sobre limite de caracteres. | - | - |
| Perfil Administrador autenticado. Fila possui propostas. | P6 já aprovada em outra aba simultaneamente. | Botão "Aprovar" acionado. | N/A | Confirmar Operação. | Erro de Concorrência. Rejeição da requisição por alteração prévia de status. Lista é atualizada. | - | - |
| Perfil Administrador autenticado. Fila possui propostas. | Proposta P7 selecionada. | Botão "Aprovar" acionado. | N/A | Confirmar Operação. Falha simulada no SMTP. | Status alterado para 'aprovado'. Erro de e-mail não reverte aprovação; gera alerta para retentativa. | - | - |
