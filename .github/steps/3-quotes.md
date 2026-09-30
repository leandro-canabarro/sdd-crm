<!-- nexo:lesson:3 -->
# Etapa 3 — Acompanhar uma negociação

**Problema:** registrar o pedido não informa o valor proposto nem a decisão do cliente.

**Entrega:** orçamento com valor total e ciclo rascunho → enviado → aprovado ou recusado.

**Entrada:** merge da etapa 2 validado.

Não implemente próximos contatos ainda.

Depois de criar a branch abaixo, acrescente critérios à especificação: centavos inteiros
positivos, transições válidas, edição livre dos dados e proibição de reabertura de decisões.

> Revise o impacto de adicionar orçamentos. Proponha testes para dinheiro, transições inválidas e edição de um aprovado sem alterar seu estado. Depois da minha revisão, implemente a fatia completa. Não implemente expiração ainda.

## Critérios

- Criar orçamento para uma solicitação existente.
- Mostrar valor em reais sem perder centavos.
- “Enviar” registra uma ação manual; não envia mensagem.
- Aprovar/recusar só depois de enviar. Estados finais não reabrem.
- Editar o valor em qualquer estado não altera a decisão comercial.
- Recusar valor zero, negativo, fracionário em centavos ou acima do inteiro seguro.

Validade será uma mudança posterior. Não faça cron nem integre email.
## Atividade: iniciar a segunda entrega

Depois do merge validado do primeiro PR, confira que não há mudanças pendentes
com `git status` e crie a nova branch a partir de `main` atualizada:

```bash
git switch main
git pull --ff-only
git switch -c feature/orcamentos-acompanhamento
```

Percorra as fases **0–6** em `.specs/002-quotes-follow-up/`
com `/sdd-init`, `/sdd-discover`, `/sdd-specify`, `/sdd-clarify`, `/sdd-design`,
`/sdd-tasks` e `/sdd-analyze`, com as mesmas classes de modelo da etapa 1.
O escopo aprovado agora é somente orçamentos; acompanhamento será um delta na etapa 4.
Analyze compara o incremento com `001-customers-requests`. Depois de APPROVE,
execute `npm run verify:specs -- .specs/002-quotes-follow-up --seal`, revise as alterações dos documentos e registre:

```bash
git add .specs/002-quotes-follow-up
git diff --cached
git commit -m "docs: especificar orçamentos e decisões"
```

Ainda não publique: implemente a fatia e seus testes primeiro. Se estiver
retomando, use `git switch feature/orcamentos-acompanhamento` sem recriá-la.

## Atividade: implementar e publicar

Depois do `APPROVE`, use `/sdd-implement` em Agent (fase 7), indicando **etapa 3**. Compare exemplos: R$ 1.250,50, valor zero e três
casas decimais. Não use apenas “o total parece certo” como verificação.

<details>
<summary>Se houver bloqueio</summary>

Um valor errado pede conferir conversão e centavos; uma decisão alterada por
edição pede separar PATCH de transição. Escolha um exemplo do critério, execute
o teste correspondente e confira o erro antes de mudar várias camadas.
Registre o diagnóstico ou peça ajuda nesta issue. Não antecipe próximos contatos
ou validade para tentar resolver um erro de orçamento.

</details>

**Demonstre o valor:** crie a proposta de Ana, registre o envio manual, aprove-a
e edite o valor. Explique por que editar os dados não reabre a decisão.

Execute `npm run check`,
`WORKSHOP_STEP=3 npm run test:acceptance` e `WORKSHOP_STEP=3 npm run test:e2e`.
Use `/sdd-verify` para registrar os critérios e resultados do incremento em
`.specs/002-quotes-follow-up/verification.md`. Execute `npm run verify:specs -- --step 3`.
Não abra PR nesta etapa. Revise e prepare os arquivos em **Source Control**
com **Stage Changes**, como na etapa anterior, e publique:

```bash
git diff --cached
git commit -m "feat: acompanhar orçamentos e decisões"
git push -u origin feature/orcamentos-acompanhamento
```

A automação valida os critérios cumulativos no push e publica a próxima lição
nesta mesma issue. Aguarde a execução concluir antes de continuar na mesma
branch. Na etapa 4 você abrirá o segundo PR, incluindo orçamentos e acompanhamento.
