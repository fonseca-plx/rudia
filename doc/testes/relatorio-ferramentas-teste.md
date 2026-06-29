# Relatório de Ferramentas de Teste — Projeto Rudiá

## 1. Cypress

### O que é?

O Cypress é uma ferramenta de testes end-to-end (E2E) e integração para aplicações web. Ele permite automatizar interações do usuário com a interface gráfica, simulando cenários reais de utilização do sistema diretamente no navegador.

### Como foi utilizado?

No projeto Rudiá, o Cypress foi utilizado para a implementação de testes de integração dos principais fluxos do sistema. Foram automatizados cenários envolvendo:

- Autenticação de usuários
- Navegação entre páginas
- Criação de viagens personalizadas
- Validação de elementos da interface

Dessa forma, foi possível verificar se diferentes componentes da aplicação funcionavam corretamente em conjunto.

---

## 2. Apache JMeter

### O que é?

O Apache JMeter é uma ferramenta destinada à execução de testes de desempenho, carga e estresse. Seu principal objetivo é avaliar como uma aplicação se comporta quando submetida a diferentes volumes de requisições simultâneas.

### Como foi utilizado?

No projeto Rudiá, o JMeter foi utilizado para testar o desempenho da API REST. Foram realizados testes de carga e estresse simulando múltiplos usuários acessando endpoints da aplicação simultaneamente. Os resultados permitiram analisar métricas como:

- Tempo de resposta
- Taxa de erros
- Capacidade de processamento sob diferentes níveis de utilização

---

## 3. Postman

### O que é?

O Postman é uma plataforma utilizada para desenvolvimento, documentação e testes de APIs. A ferramenta permite criar e executar requisições HTTP, validar respostas e automatizar verificações por meio de scripts.

### Como foi utilizado?

No projeto Rudiá, o Postman foi utilizado para a realização dos testes funcionais da API. Foram criadas coleções contendo os endpoints do sistema, permitindo validar:

- Cenários de sucesso e tratamento de erros
- Regras de negócio
- Autenticação

Além disso, os scripts de teste do Postman auxiliaram na verificação automática dos códigos de resposta e dos dados retornados pela API.

---

## 4. Coverage.py

### O que é?

O Coverage.py é uma ferramenta para análise de cobertura de testes em aplicações Python. Seu objetivo é identificar quais trechos do código foram executados durante a execução dos testes automatizados.

### Como foi utilizado?

No projeto Rudiá, o Coverage.py foi utilizado em conjunto com os testes automatizados da API desenvolvida em Django. A ferramenta permitiu:

- Medir o percentual de cobertura dos testes
- Identificar métodos, funções e fluxos ainda não exercitados

Essas informações auxiliaram a equipe na criação de novos testes e no aumento da confiabilidade da aplicação.

---

## 5. Lighthouse

### O que é?

O Lighthouse é uma ferramenta de auditoria desenvolvida pelo Google para avaliação de aplicações web. Ela realiza análises automáticas relacionadas a desempenho, acessibilidade, boas práticas de desenvolvimento e SEO.

### Como foi utilizado?

No projeto Rudiá, o Lighthouse foi utilizado para avaliar a qualidade da aplicação web sob a perspectiva do usuário final. Foram analisados indicadores de:

- Desempenho da interface
- Acessibilidade dos componentes
- Conformidade com boas práticas de desenvolvimento web
- Otimizações gerais da aplicação

Os resultados serviram como base para identificar oportunidades de melhoria na experiência de uso do sistema.

---

## 6. Visão Geral das Ferramentas

| Ferramenta | Tipo de Teste | Camada Avaliada |
|------------|:-------------:|-----------------|
| Cypress | Integração / E2E | Interface (frontend) |
| Apache JMeter | Carga / Estresse / Desempenho | API REST |
| Postman | Funcional | API REST |
| Coverage.py | Cobertura de testes | Backend (Django) |
| Lighthouse | Auditoria web | Interface (frontend) |

---

## 7. Conclusão

A utilização combinada dessas ferramentas permitiu avaliar diferentes aspectos da qualidade do projeto Rudiá. Enquanto o Cypress validou o funcionamento integrado da interface, o Postman garantiu a correta implementação dos endpoints da API. O JMeter possibilitou a análise de desempenho e capacidade da aplicação, o Coverage.py auxiliou na medição da cobertura dos testes automatizados e o Lighthouse contribuiu para a avaliação da qualidade da interface web.

Em conjunto, essas ferramentas forneceram uma visão abrangente sobre a confiabilidade, desempenho e usabilidade do sistema.
