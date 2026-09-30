<!-- nexo:lesson:6 -->
# Etapa 6 — Demonstrar a entrega, não apenas o código

**Problema:** uma aplicação que compila ainda pode não resolver o trabalho da equipe comercial.

**Entrega:** cenário completo, revisão e `docs/delivery.md` com evidências.

**Entrada:** etapa 5 validada.

Esta é a única etapa que
valida a entrega completa e encerra a jornada; as anteriores validaram incrementos.

Use `/sdd-verify` no editor para preparar a avaliação, sem substituir o
processo obrigatório de revisão de código no GitHub. Conte a história de Ana: pedido recuperado,
proposta, retorno, validade e decisão. Demonstre também um erro, não só o caminho feliz.

> Revise a implementação contra os critérios da especificação. Liste desvios com evidências. Não amplie o escopo nem refatore sem necessidade. Depois das correções, proponha uma demonstração do pedido à decisão comercial e da expiração à prorrogação.

## Critérios

- Jornada completa pela interface: cliente → solicitação → orçamento → envio → decisão.
- Dados recuperáveis depois de reiniciar a API.
- Pendências, expiração e edição livre demonstradas.
- Especificação, testes e comportamento coerentes.
- `docs/delivery.md` descreve cenário executado, critérios cobertos, resultado e limitações.
- Não há dados pessoais reais, segredos ou banco local no PR.

Organize `docs/delivery.md` com estas seções de nível 2: `Cenário`, `Critérios`,
`Resultado`, `Limitações` e `Revisões e integrações`. Use evidências reais, não
texto de preenchimento; tamanho do documento não comprova qualidade.

No documento, inclua os links dos dois PRs anteriores, sessão do Coding Agent,
revisões de código e verificações automáticas, além do cenário de migração executado. Depois de abrir este
PR, acrescente seu link e a revisão de código em um novo commit se necessário. Registre
comandos e resultados reais, limitações e decisões de revisão; não invente
achados quando nenhuma correção for necessária.

Após a validação da etapa anterior, continue na branch `feature/validade-orcamentos`.
Execute `npm run check`,
`WORKSHOP_STEP=6 npm run test:acceptance` e `WORKSHOP_STEP=6 npm run test:e2e`.
Execute também `npm run verify:specs -- --step 6`: ele confere os três incrementos
e a estrutura do documento final. O comportamento completo é verificado pelos
testes cumulativos e pela demonstração humana.

<details>
<summary>Se houver bloqueio</summary>

Se faltar uma seção do documento final, prepare seu conteúdo real antes de
repetir a verificação. Se faltar uma evidência, execute o cenário ou registre
a pendência; não troque por “a IA confirmou”. Confira o primeiro erro dos testes
cumulativos para localizar a regressão. Peça ajuda nesta issue sem abrir outra
branch ou PR.

</details>

## Atividade: publicar a entrega final

Revise o documento e eventuais correções. Em **Source Control**, use **Stage
Changes** nos arquivos da entrega, incluindo `docs/delivery.md`, e execute:

```bash
git diff --cached
git commit -m "docs: registrar evidências da entrega"
git push
```

Este push prepara a entrega; a validação final é acionada pelo PR, não pelo push isolado.

## Atividade: abrir, revisar e integrar o terceiro PR

1. No seu repositório no GitHub, abra **Pull requests → New pull request**.
2. Selecione **base: main** e **compare: feature/validade-orcamentos**. Confira o
   conjunto de alterações sobre as duas entregas já integradas e clique em
   **Create pull request** (não crie como rascunho).
3. Dê um título à entrega e preencha o template com critérios, evidências,
   impacto da validade e limitações. O link para esta issue é opcional; não
   use `Closes`, `Fixes` ou `Resolves`, para não encerrá-la antes da automação.
4. Clique em **Create pull request**. A validação final confere toda a jornada,
   os documentos de especificação vigentes e `docs/delivery.md`. Acompanhe **Checks** e o resultado das verificações nesta mesma issue.
5. Solicite **Copilot** em **Reviewers** no GitHub. Ao avaliar a revisão de código, confira
   expiração, prorrogação, migração e preservação das decisões contra a especificação,
   incluindo regressões nas funcionalidades já integradas.
   Avalie as sugestões e registre quais aplicou ou descartou e por quê.
   Revise **Files changed** e as evidências. Em dupla, peça revisão; sozinho,
   registre sua autoavaliação. Não é necessário marcar uma caixa de seleção ou usar uma frase específica para liberar a próxima ação.
   Se houver falha, corrija na mesma branch, faça commit e push: o PR é atualizado
   e as verificações são executadas novamente. Solicite nova revisão após correções relevantes.
6. Após todas as verificações automáticas aprovadas e a revisão humana, clique em **Merge pull request**
   e confirme o merge. Volte à issue e aguarde a validação final.

A automação valida novamente o commit integrado no evento de merge, publica
a revisão final e encerra a issue do exercício somente se os testes passarem.
Fechar sem merge não conclui. Não é necessário publicar a aplicação em um servidor público.
