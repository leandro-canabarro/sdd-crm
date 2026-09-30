# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React 19, Vite, TypeScript strict, Express, SQLite local (`node:sqlite`), npm workspaces. Existing codebase; no change of stack.

## Users

Equipe de atendimento e equipe comercial de uma pequena empresa de manutenção de escritórios. Trabalham em desktop, em sessões curtas e repetidas, registrando pedidos e acompanhando propostas. Não há contas individuais neste treinamento.

Audiência secundária: participantes de um treinamento sobre Spec-Driven Development, que implementam o produto seguindo o mesmo design e a mesma arquitetura de componentes.

## Product Purpose

Nexo CRM dá contexto comercial acessível: quem pediu, o que precisa, qual é a proposta, em que situação está e quem precisa de retorno. Sucesso: recuperar o pedido após reiniciar a API, encontrar um orçamento, registrar uma decisão e localizar um próximo contato.

## Positioning

Um CRM de orçamentos pequeno e verificável, construído como jornada de treinamento: cada decisão passa por especificação rastreável antes do código.

## Operating Context

- Três blocos obrigatórios: clientes e solicitações; orçamentos e acompanhamento; validade e entrega final. Cada etapa entrega um incremento; somente a etapa 6 valida a jornada completa.
- Fluxo SDD: Init, Discover, Specify, Clarify, Design, Tasks, Analyze, Implement, Verify.
- Dados fictícios apenas (ex.: Ana, Oficina Horizonte, ana@example.test, R$ 1.250,50).
- Calendário de negócio `America/Sao_Paulo`; valores em centavos.

## Capabilities and Constraints

- Nomes acessíveis em pt-BR fixados em `docs/contract.md` são contrato dos testes.
- Sem autenticação, serviços externos, PDF ou envio real.
- Erros explícitos na interface; sem sucesso fictício.
- Interface em pt-BR; identificadores em inglês.
- Layout, tokens e componentes seguem `frontend/DESIGN.md` e a referência local `/?preview=ui`; nenhuma funcionalidade futura é autorizada pela prévia.

## Evidence on Hand

`docs/brief.md` e `docs/contract.md`. Não há clientes reais, métricas, depoimentos nem identidade visual prévia; não inventar.

## Product Principles

1. Contexto antes de volume: mostrar a próxima ação e a situação, não todos os campos.
2. Estado honesto: carregando, vazio, erro e sucesso são sempre visíveis.
3. Rastreabilidade: toda tela e regra remonta a um requisito da especificação.
4. Consistência acima de expressão: todos os participantes compõem as mesmas peças.

## Accessibility & Inclusion

WCAG 2.2 AA como alvo. Operação completa por teclado, foco visível, listas semânticas, rótulos explícitos, cor nunca como único sinal de estado.
