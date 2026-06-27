# 📌 Testes Funcionais - CDU 11 - Gerenciar meus serviços

## 📋 Tabela de Testes Planejados

### 1.1 Visualizar Meus Serviços

| Nº | Usuário Logado | Fluxo ou ação | Tipo de usuário | Possui serviço | Resultado Esperado | Status | Observação |
|----|----------------|-----------------|----------------|-------------|--------------------|--------|------------|
| 01 | empresa_a | Acessar Perfil > Meus Serviços | Parceiro | Sim | ✅ Cards dos serviços do parceiro empresa_a são exibidos com sucesso | ✅ Bem Sucedido | Fluxo executado com sucesso |
| 02 | empresa_b | Acessar Perfil > Meus Serviços | Parceiro | Não | ✅ Exibe tela sem serviços | ✅ Bem Sucedido | Fluxo executado com sucesso |
| 03 | usuario_qualquer | Forçar acesso à URL de perfil de outro usuário do tipo parceiro | Qualquer um | Sim ou Não | ❌ Retorna erro 403 (Proibido) | ✅ Bem Sucedido | Não é possivel acessar o perfil de outro parceiro |
| 04 | empresa_a | parceiro entra no seu perfil e aparecem serviços de outro parceiro | Parceiro | Sim ou não | ❌ Erro de visualização | ✅ Bem Sucedido | Interface não permite a exibir serviços de outros parceiros |
