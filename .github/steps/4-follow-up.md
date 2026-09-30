<!-- nexo:lesson:4 -->
# Etapa 4 — Delegar sem perder o controle

**Problema:** Ana pediu retorno, mas a equipe comercial ainda depende da memória.

**Entrega:** próximo contato por orçamento e filtro de pendências, implementados pelo **Coding Agent no segundo PR**.

**Entrada:** etapa 3 validada.

Continue na branch `feature/orcamentos-acompanhamento`; não crie outra issue ou branch.

## Atividade: preparar uma tarefa que outra execução consiga entender

Atualize a descoberta com `/sdd-discover` e use `/sdd-specify` e `/sdd-clarify`
em `.specs/002-quotes-follow-up`, indicando etapa 4. Preserve IDs e critérios
da etapa 3; acrescente requisitos e tarefas só para próximos contatos.
Atualize `design.md`, `tasks.md` e `analysis.md` (`/sdd-design`, `/sdd-tasks`,
`/sdd-analyze` até APPROVE). Execute
`npm run verify:specs -- .specs/002-quotes-follow-up --seal` antes de delegar.
Aprove os critérios abaixo e
registre seus IDs na especificação antes de delegar:

| Exemplo com relógio fixo em 2030-06-15 | Resultado de `followUp=due` |
|---|---|
| Enviado, contato ontem ou hoje | Incluído |
| Enviado, contato amanhã ou sem data | Excluído |
| Rascunho, aprovado ou recusado, mesmo com contato atrasado | Excluído |
| Data impossível, como 2030-02-30 | Erro explícito |

É possível registrar, alterar e limpar a data em qualquer orçamento. A API e
a interface devem concordar. Não há email, cron nem validade nesta etapa.

```bash
git add .specs/002-quotes-follow-up
git diff --cached
git commit -m "docs: especificar próximos contatos para delegação"
git push
```

## Atividade: abrir o PR e delegar na nuvem

1. No GitHub, abra **Pull requests → New pull request**, com **base: main** e
   **compare: feature/orcamentos-acompanhamento**.
2. Use o título **Controlar orçamentos e próximos contatos**. Na seta ao lado de
   **Create pull request**, escolha **Create draft pull request**.
3. No PR, publique um comentário como o abaixo, substituindo os IDs pelos seus:

   ```text
   @copilot Implemente somente a etapa 4 neste PR e nesta branch.
   Leia .github/copilot-instructions.md, docs/brief.md, docs/contract.md
   e .specs/002-quotes-follow-up/; siga .github/skills/sdd-implement/SKILL.md.
   Os critérios <substituir pelos IDs AC-NNN reais> de próximos
   contatos já foram revisados por mim; pode implementar essa fatia.

   Entregue registro, alteração e limpeza de nextContactOn e filtro
   followUp=due na API e na interface. Preserve as etapas 2–3 e os labels.
   Use datas reais e relógio fixo nos testes.
   Não implemente validade, expiração, email ou cron.
   Não altere os verificadores nem os fluxos de automação para contornar falhas.
   Não crie outra branch, PR ou issue; não faça merge.

   Execute npm run check, WORKSHOP_STEP=4 npm run test:acceptance
   e WORKSHOP_STEP=4 npm run test:e2e.
   Informe os critérios atendidos, comandos realmente executados,
   resultados e limitações. Faça as alterações no próprio PR.
   ```

> [!IMPORTANT]
> Não atribua a issue do treinamento ao agente: ela contém a jornada inteira.
> O comentário do PR delimita a missão. O agente não conhece sua conversa no chat do Codespaces.
> Falhas nas verificações automáticas do PR em rascunho são esperadas enquanto a implementação estiver incompleta; não desabilite validações.

## Atividade: acompanhar, conferir e sincronizar

No GitHub, abra a aba **Conversation** do segundo PR. Localize o evento do
Coding Agent e clique no link da sessão para acompanhar os logs.
Enquanto ele trabalha, confronte os exemplos da tabela com a especificação. Não edite
nem publique commits na mesma branch em paralelo.

Se aparecer o botão **Approve and run workflows**, confira primeiro as alterações
na aba **Files changed** do mesmo PR. Só autorize a execução depois dessa conferência.
Se houver falha de preparação ou de testes, peça uma correção delimitada no PR;
ausência de execução não é sucesso. Não aprove mudanças indevidas nos fluxos de automação.

Depois que o agente terminar, volte ao Codespaces. No terminal, confira se há
mudanças pendentes:

```bash
git status
```

Se houver mudanças locais ou divergência, pare e reconcilie conscientemente:
não use reset ou force push para descartar trabalho.

Com a branch sem mudanças pendentes e sem divergência, execute na raiz do projeto:

```bash
git pull --ff-only
npm run check
WORKSHOP_STEP=4 npm run test:acceptance
WORKSHOP_STEP=4 npm run test:e2e
```

Use `/sdd-verify` para atualizar `.specs/002-quotes-follow-up/verification.md`
com a evidência de cada critério novo, sem apagar as anteriores.
Execute `npm run verify:specs -- --step 4` e publique as evidências no mesmo PR.
Só então marque as tarefas como concluídas. Isso verifica o incremento, não encerra o treinamento.

**Demonstre o valor:** encontre o orçamento enviado de Ana com contato hoje,
limpe a data e confira que ele sai das pendências. Nos exemplos manuais, use o
dia atual de `America/Sao_Paulo`; 2030-06-15 é o relógio dos testes, não do produto.

## Atividade: revisar e integrar a segunda entrega

1. Solicite **Copilot** em **Reviewers**. Revise você também dinheiro,
   transições, edição livre e filtros contra os critérios da especificação.
2. Avalie sugestões e faça as correções necessárias. Você pode pedir ao agente
   uma correção específica por `@copilot`, novamente sem trabalho concorrente.
3. Registre no PR os links da sessão do agente, da revisão de código e das verificações automáticas, mais os exemplos que
   conferiu. Se não houver achados, não invente uma correção.
4. Solicite nova revisão após correções relevantes. Com a avaliação humana
   concluída e as verificações da etapa aprovadas, clique em **Ready for review** e depois em
   **Merge pull request**.

A automação valida novamente o merge e só então publica a etapa 5 nesta mesma
issue. Fechar sem merge não avança; não encerre a issue pelo PR.

<details>
<summary>Se houver bloqueio</summary>

Confira permissão de escrita, políticas e disponibilidade do agente na cópia.
Consulte a timeline e os logs antes de enviar novamente a tarefa. Não substitua
a atividade obrigatória por uma implementação local sem resolver o acesso.
O fluxo de [trabalho em PRs existentes](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-github#continuing-work-on-a-pull-request)
permite commits na própria branch; não selecione a opção de abrir outro PR.

Se o agente terminar, mas o filtro estiver incorreto, confronte primeiro a tabela
de exemplos com o teste que falhou. Peça uma correção delimitada no mesmo PR,
preservando critérios já atendidos. Para ajuda do palestrante, comente nesta
issue com o link da sessão ou execução, sem expor tokens ou dados pessoais.

</details>
