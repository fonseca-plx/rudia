# 📌 Testes Funcionais - CDU 01 - Criar Viagem Personalizada

## 📋 Tabela de Testes Planejados

| Nº | Destino | Dias | Viajantes | Hospedagem | Lazer | Alimentação | Transporte | Nome | Descrição | Visibilidade | Resultado Esperado | Status | Observação |
|----|---------|------|-----------|------------|-------|-------------|------------|------|-----------|--------------|--------------------| ------ | ---------- |
| 01 | Natal | 3 | (adultos 2, crianças 1) | 1 | 1 | 1 | 1 | Rota Nordeste | Planejamento completo de viagem | PUBLICO | ✅ Viagem Criada com Sucesso | ✅ Bem Sucedido | Fluxo executado conforme esperado e viagem criada com sucesso. |
| 02 | (vazio) | 4 | (adultos 2, crianças 2) | 1 | 1 | 1 | 1 | Trip RN Legal | Descrição válida de passeio | PUBLICO | ❌ Destino obrigatório | ✅ Bem Sucedido | A interface exige a seleção de um destino antes de permitir o avanço para a próxima etapa. |
| 03 | ### | 2 | (adultos 3, crianças 0) | 1 | 1 | 1 | 1 | Jornada Litoral | Viagem com amigos no litoral | PUBLICO | ❌ Destino inválido | ✅ Bem Sucedido | O campo Destino utiliza uma lista de localidades pré-cadastradas, impossibilitando a inserção de valores fora do domínio permitido. |
| 04 | Mossoró | 1 | (adultos 1, crianças 1) | 1 | 1 | 1 | 1 | Viagem Mossoró | Explorar cultura e passeios locais | PUBLICO | ✅ Viagem Criada com Sucesso | ✅ Bem Sucedido | Fluxo executado conforme esperado e viagem criada com sucesso. |
| 05 | Parnamirim | 0 | (adultos 2, crianças 0) | 1 | 1 | 1 | 1 | Trip Parnamirim | Passeio urbano planejado | PUBLICO | ❌ Dias deve ser > 0 | ✅ Bem Sucedido | A interface exige o preenchimento da quantidade de dias antes de permitir o avanço no fluxo. |
| 06 | Caicó | -3 | (adultos 2, crianças 1) | 1 | 1 | 1 | 1 | Roteiro Seridó | Cultura regional e gastronomia | PUBLICO | ❌ Dias inválido | ✅ Bem Sucedido | O campo Quantidade de Dias restringe a entrada a valores inteiros positivos, impedindo a inserção de números negativos. |
| 07 | Currais Novos | 1 | (adultos 1, crianças 0) | 1 | 1 | 1 | 1 | Solo Seridó Trip | Experiência individual planejada | PUBLICO | ✅ Viagem Criada com Sucesso | ✅ Bem Sucedido | Fluxo executado conforme esperado e viagem criada com sucesso. |
| 08 | Pau dos Ferros | 2 | (adultos 2, crianças 2) | 1 | 1 | 1 | 1 | Família Oeste RN | Viagem com foco familiar | PUBLICO | ✅ Viagem Criada com Sucesso | ✅ Bem Sucedido | Fluxo executado conforme esperado e viagem criada com sucesso. |
| 09 | Natal | 1 | (adultos 0, crianças 2) | 1 | 1 | 1 | 1 | Kids Tour RN | Passeio sem responsável adulto | PUBLICO | ❌ Mínimo 1 adulto | ✅ Bem Sucedido | A interface exige pelo menos um adulto na composição dos viajantes antes de permitir a continuidade do cadastro. |
| 10 | Mossoró | 1 | (adultos 0, crianças 0) | 1 | 1 | 1 | 1 | Viagem Nula RN | Nenhum participante definido | PUBLICO | ❌ Pelo menos 1 viajante | ✅ Bem Sucedido | A interface impede a continuidade do fluxo quando não há participantes informados ou quando não existe ao menos um adulto na viagem. |
| 11 | Parnamirim | 1 | (adultos -1, crianças 1) | 1 | 1 | 1 | 1 | Adulto Inválido | Teste de valor negativo adulto | PUBLICO | ❌ Adultos inválido | ✅ Bem Sucedido | O campo Quantidade de Adultos possui restrição de valor mínimo, impedindo a inserção de números negativos. |
| 12 | Caicó | 1 | (adultos 1, crianças -2) | 1 | 1 | 1 | 1 | Criança Inválida | Teste de valor negativo criança | PUBLICO | ❌ Crianças inválido | ✅ Bem Sucedido | O campo Quantidade de Crianças possui restrição de valor mínimo, impedindo a inserção de números negativos. |
| 13 | Natal | 2 | (adultos 2, crianças 0) | 1 | 1 | 1 | 1 | Viagem Completa RN | Planejamento equilibrado geral | PUBLICO | ✅ Viagem Criada com Sucesso | ✅ Bem Sucedido | Fluxo executado conforme esperado e viagem criada com sucesso. |
| 14 | Currais Novos | 2 | (adultos 2, crianças 1) | 0 | 1 | 1 | 1 | Sem Estadia RN | Falta de hospedagem | PUBLICO | ❌ Hospedagem obrigatória | ✅ Bem Sucedido | A finalização do cadastro é bloqueada enquanto nenhuma hospedagem for selecionada. |
| 15 | Pau dos Ferros | 2 | (adultos 2, crianças 1) | 2 | 1 | 1 | 1 | Duplo Hotel RN | Seleção inválida de hospedagem | PUBLICO | ❌ Apenas 1 hospedagem | ✅ Bem Sucedido | A interface permite a seleção de apenas uma hospedagem por viagem, impedindo múltiplas seleções simultâneas. |
| 16 | Mossoró | 2 | (adultos 2, crianças 0) | 1 | 0 | 1 | 1 | Sem Lazer RN | Falta de atividades | PUBLICO | ❌ Mínimo 1 lazer | ✅ Bem Sucedido | A finalização do cadastro é bloqueada enquanto nenhum serviço de lazer for selecionado. |
| 17 | Parnamirim | 2 | (adultos 2, crianças 0) | 1 | 3 | 1 | 1 | Lazer Total RN | Diversas opções selecionadas | PUBLICO | ✅ Viagem Criada com Sucesso | ✅ Bem Sucedido | Fluxo executado conforme esperado e viagem criada com sucesso. |
| 18 | Assú | 2 | (adultos 2, crianças 0) | 1 | 1 | 0 | 1 | Sem Refeição RN | Nenhum serviço alimentar | PUBLICO | ❌ Mínimo 1 alimentação | ✅ Bem Sucedido | A finalização do cadastro é bloqueada enquanto nenhum serviço de alimentação for selecionado. |
| 19 | Currais Novos | 2 | (adultos 2, crianças 0) | 1 | 1 | 3 | 1 | Food Experience RN | Experiência gastronômica | PUBLICO | ✅ Viagem Criada com Sucesso | ✅ Bem Sucedido | Fluxo executado conforme esperado e viagem criada com sucesso. |
| 20 | Natal | 2 | (adultos 2, crianças 0) | 1 | 1 | 1 | 0 | Sem Transporte RN | Falta de deslocamento | PUBLICO | ❌ Transporte obrigatório | ✅ Bem Sucedido | A finalização do cadastro é bloqueada enquanto nenhum serviço de transporte for selecionado. |
| 21 | Mossoró | 2 | (adultos 2, crianças 0) | 1 | 1 | 1 | 2 | Transporte Duplicado | Seleção inválida | PUBLICO | ❌ Apenas 1 transporte | ✅ Bem Sucedido | A interface permite a seleção de apenas um serviço de transporte por viagem, impedindo múltiplas seleções simultâneas. |
| 22 | Caicó | 2 | (adultos 2, crianças 0) | 1 | 1 | 1 | 1 | ABCDE | Descrição válida completa aqui | PUBLICO | ✅ Viagem Criada com Sucesso | ✅ Bem Sucedido | Fluxo executado conforme esperado e viagem criada com sucesso. |
| 23 | Parnamirim | 2 | (adultos 2, crianças 0) | 1 | 1 | 1 | 1 | ABCD | Descrição válida completa aqui | PUBLICO | ❌ Nome < 5 caracteres | ✅ Bem Sucedido | A interface valida o tamanho mínimo do nome do viagem e impede a gravação com menos de 5 caracteres. |
| 24 | Assú | 2 | (adultos 2, crianças 0) | 1 | 1 | 1 | 1 | Viagem completa pelo interior do Rio Grande do Norte explorando cultura local, gastronomia típica e pontos turísticos históricos da região com roteiro | Descrição válida completa aqui | PUBLICO | ✅ Viagem Criada com Sucesso | ✅ Bem Sucedido | Fluxo executado conforme esperado e viagem criada com sucesso. |
| 25 | Currais Novos | 2 | (adultos 2, crianças 0) | 1 | 1 | 1 | 1 | Viagem completa pelo interior do Rio Grande do Norte explorando cultura local, gastronomia típica e pontos turísticos históricos da região com roteiro adicional | Descrição válida completa aqui | PUBLICO | ❌ Nome > 150 caracteres | ✅ Bem Sucedido | A interface valida o limite máximo do nome do viagem e impede a gravação com mais de 150 caracteres. |
| 26 | Natal | 2 | (adultos 2, crianças 0) | 1 | 1 | 1 | 1 | Plano Completo RN | 1234567890 | PUBLICO | ✅ Viagem Criada com Sucesso | ✅ Bem Sucedido | Fluxo executado conforme esperado e viagem criada com sucesso. |
| 27 | Pau dos Ferros | 2 | (adultos 2, crianças 0) | 1 | 1 | 1 | 1 | Plano Oeste RN | Curta | PUBLICO | ❌ Descrição < 10 caracteres | ✅ Bem Sucedido | A interface valida o tamanho mínimo da descrição e impede a gravação com menos de 10 caracteres. |
| 28 | Mossoró | 2 | (adultos 2, crianças 0) | 1 | 1 | 1 | 1 | Plano Longo RN | Viagem cuidadosamente planejada com roteiro detalhado incluindo hospedagem confortável, opções variadas de lazer, alimentação regional e transporte organizado para todos os dias da estadia garantindo uma experiência completa e tranquila para todos os participantes envolvidos no planejamento da viagem | PUBLICO | ✅ Viagem Criada com Sucesso | ✅ Bem Sucedido | Fluxo executado conforme esperado e viagem criada com sucesso. |
| 29 | Parnamirim | 2 | (adultos 2, crianças 0) | 1 | 1 | 1 | 1 | Plano Excedente RN | Viagem cuidadosamente planejada com roteiro detalhado incluindo hospedagem confortável, opções variadas de lazer, alimentação regional e transporte organizado para todos os dias da estadia, garantindo uma experiência completa e tranquila para todos os participantes envolvidos no planejamento da viagem. O roteiro contempla visitas aos principais pontos turísticos da região, experiências gastronômicas típicas, atividades culturais, momentos de descanso e deslocamentos previamente organizados. Além disso, inclui sugestões de passeios alternativos, horários recomendados para cada atividade, informações complementares sobre os locais visitados, dicas de segurança, orientações para os viajantes, contatos úteis, recomendações de restaurantes, opções de entretenimento noturno, locais para compras, pontos de apoio ao turista e observações gerais destinadas a proporcionar uma experiência ainda mais completa, personalizada e satisfatória durante toda a viagem. | PUBLICO | ❌ Descrição > 500 caracteres | ✅ Bem Sucedido | A interface valida o limite máximo da descrição e impede a gravação com mais de 500 caracteres. |
| 30 | Natal | 2 | (adultos 2, crianças 1) | 1 | 1 | 1 | 1 | Roteiro Praias RN | Viagem planejada com foco em descanso e lazer | PUBLICO | ✅ Viagem Criada com Sucesso | ✅ Bem Sucedido | Fluxo executado conforme esperado e viagem criada com sucesso. |
| 31 | Mossoró | 2 | (adultos 2, crianças 0) | 1 | 1 | 1 | 1 | Tour Cultural RN | Exploração de pontos históricos e culturais | PRIVADO | ✅ Viagem Criada com Sucesso | ✅ Bem Sucedido | Fluxo executado conforme esperado e viagem criada com sucesso. |
| 32 | Parnamirim | 2 | (adultos 2, crianças 0) | 1 | 1 | 1 | 1 | Viagem Urbana RN | Planejamento de passeio urbano completo | (vazio) | ❌ Visibilidade inválida |  ✅ Bem Sucedido | O campo Visibilidade possui uma opção padrão obrigatória, não permitindo que permaneça sem valor definido. |
| 33 | Currais Novos | 2 | (adultos 2, crianças 0) | 1 | 1 | 1 | 1 | Viagem Alternativa RN | Roteiro alternativo com experiências locais | AMIGOS | ❌ Visibilidade inválida (fora do domínio) | ✅ Bem Sucedido | O campo Visibilidade utiliza opções pré-definidas, impossibilitando a seleção de valores fora do domínio permitido pelo sistema. |

<br>

## 🔎 Cobertura dos Testes por Requisitos

### 🎯 Planejados

> **33 Testes Planejados** \
> Valor de Cobertura: **100%**

### 🛠️ Implementados

> **0 Testes Implementados** \
> Valor de Cobertura: **0%**

### 🚀 Executados

> **33 Testes Executados (MANUALMENTE)** \
> Valor de Cobertura: **100%**

### ✅ Bem-Sucedidos

> **33 Testes Bem-Sucedidos** \
> Valor de Cobertura: **100%**
