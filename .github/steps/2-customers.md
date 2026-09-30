<!-- nexo:lesson:2 -->
# Etapa 2 — Encontrar quem pediu o serviço

**Problema:** a equipe de atendimento não consegue recuperar o cliente e a solicitação sem procurar mensagens.

**Entrega:** cadastrar/listar clientes e solicitações, com interface, API e SQLite.

**Entrada:** etapa 1 validada, decisões revisadas e aprovação vigente.

> Implemente somente os critérios de clientes e solicitações da especificação. Primeiro proponha testes para sucesso, campos inválidos, vínculo inexistente e persistência após reiniciar. Preserve a função createApp e a rota de verificação de disponibilidade /api/health. Não implemente orçamentos.

## Atividade: orientar e acompanhar o Agent Mode

Fases **7 Implement** e **8 Verify**. No **Copilot Chat** do Codespaces, selecione
**Agent** e invoque `/sdd-implement` (modelo Equilibrado), indicando a funcionalidade
`001-customers-requests` e a etapa 2. A skill só prossegue se `analysis.md` estiver em `APPROVE`.

Antes de começar, na página da aplicação inicial, clique em
**Consultar a referência de componentes** para conferir os exemplos.
Componha as telas com `frontend/src/ui` e organize o código da API em módulos
dentro de `backend/src/modules/`. Antes de autorizar comandos, confira o que será executado.
Peça ao agente para relacionar as mudanças às instruções do repositório:
escopo atual, rótulos dos campos e botões e tratamento de erros. Acompanhe ferramentas e resultados,
não apenas a mensagem final. Se falhar, peça diagnóstico e correção delimitada.

## Critérios

- Cliente com nome e email válidos é salvo e aparece na tela.
- Solicitação referencia um cliente real e aparece na tela.
- Campos vazios, email inválido e vínculo inexistente mostram mensagens que explicam o problema e como corrigi-lo.
- Dados continuam disponíveis após reiniciar a API.
- A interface trata vazio, envio em andamento e erro sem perder silenciosamente o trabalho.
- Rótulos dos campos e botões seguem `docs/contract.md`; componentes, cores e composição seguem `frontend/DESIGN.md`.

Atualize a especificação quando encontrar uma ambiguidade. Não aceite a primeira implementação sem comparar o comportamento com os critérios.

Após a validação da etapa 1, continue na branch `feature/clientes-solicitacoes` e nesta
mesma issue. No terminal do Codespaces, na raiz do projeto, execute:

```bash
npm run check
npx playwright install chromium
WORKSHOP_STEP=2 npm run test:acceptance
WORKSHOP_STEP=2 npm run test:e2e
```

Registre as evidências em `.specs/001-customers-requests/verification.md` com `/sdd-verify` (uma linha por `AC-NNN`, comandos reais e revisão humana). No editor do Codespaces, abra **Source Control**, revise as alterações dos arquivos e
use **Stage Changes** (`+`) somente nos arquivos desta entrega, incluindo testes
e `.specs/001-customers-requests`. Não inclua banco local ou segredos. No terminal:

```bash
npm run verify:specs -- --step 2
git diff --cached
git commit -m "feat: cadastrar clientes e solicitações"
git push
```

Se implementação e testes forem mudanças separadas, registre commits distintos
com mensagens que expliquem cada uma. Não deixe testes de fora da entrega.

**Demonstre o valor:** cadastre Ana e sua solicitação, reinicie a API e recupere
o pedido. Tente um email inválido e opere o formulário pelo teclado. Confira
o que aconteceu de fato antes de aceitar “implementação concluída”.

<details>
<summary>Se houver bloqueio</summary>

Separe as evidências: a API aceita o cadastro? O registro permanece após
reiniciar? A interface mostra o retorno ou um erro acionável? Confira o critério
e o primeiro comando que falhou antes de pedir uma reescrita completa.
Use o contrato para conferir nomes acessíveis e vínculos. Peça ajuda nesta issue,
com o resultado esperado, o observado e a execução correspondente.

</details>

## Atividade: abrir o primeiro PR

1. No GitHub, abra **Pull requests → New pull request**.
2. Escolha **base: main** e **compare: feature/clientes-solicitacoes**.
3. Confira as alterações dos arquivos, clique em **Create pull request** e descreva os critérios,
   evidências e limitações. Sugestão de título: **Cadastrar clientes e solicitações**.
4. Acompanhe **Checks**: a validação da etapa confere a especificação, os tipos TypeScript, os testes, a compilação, a API, a persistência e o funcionamento no navegador.
   O push isolado não libera o próximo bloco; é necessário este PR e seu merge.

## Atividade: revisar com o Copilot e integrar

1. Em **Reviewers**, solicite uma revisão ao **Copilot** no GitHub e aguarde.
   Se não aparecer, resolva o acesso conferido na preparação do ambiente antes de continuar.
   `/sdd-verify` no editor complementa, mas não substitui essa atividade.
2. Use como orientação: “Encontre divergências dos critérios de clientes e
   solicitações, problemas de validação e persistência. Explique cada achado.”
3. Avalie as sugestões: aplique as pertinentes e justifique as que não se aplicam.
   Revise também **Files changed** e registre no PR o resultado da avaliação.
4. Se houver correções, prepare somente os arquivos alterados, faça novo commit
   (por exemplo, `fix: ajustar validação de clientes`) e `git push`.
   O mesmo PR é atualizado; aguarde as verificações automáticas novamente.
   Solicite nova revisão em **Reviewers** após correções relevantes.
   Atualize `verification.md` com os links reais da revisão de código e das verificações automáticas; antes de
   ocorrerem, registre-os como pendentes, nunca como concluídos.
5. Com a revisão humana concluída e todas as verificações automáticas aprovadas, clique em
   **Merge pull request** e confirme.

A aprovação da IA não substitui sua revisão. A automação valida novamente o commit
integrado e só então publica a etapa 3 nesta issue. Fechar sem merge não avança.
Não use `Closes`, `Fixes` ou `Resolves` para a issue do exercício.
Registre links da revisão de código e das verificações automáticas no PR. Se não houver achados, descreva
o que conferiu sem inventar correções.
