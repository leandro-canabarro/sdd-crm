<!-- nexo:lesson:1 -->
# Etapa 1 — Especificar antes de construir (fases SDD 0–6)

**Problema:** “Precisamos de um CRM” não diz o que deve acontecer quando uma solicitação chega.

**Entrega:** pasta `.specs/001-customers-requests/` com os seis documentos de especificação revisados na fase **Analyze**, sobre cadastrar clientes e solicitações.

**Entrada:** etapa 0 validada e ambiente conferido pelo participante.

Não implemente código nesta etapa.

## O caminho SDD deste bloco

No **Copilot Chat** do Codespaces, use as skills do repositório na ordem abaixo.
Cada skill indica a classe de modelo recomendada; escolha um modelo compatível.
Use `/sdd-pipeline` sempre que quiser saber a fase atual.

| Fase | Skill | Classe de modelo | Artefato |
|---|---|---|---|
| 0 Init | `/sdd-init` | Equilibrado | pasta + templates |
| 1 Discover | `/sdd-discover` | Equilibrado | `discovery.md` |
| 2 Specify | `/sdd-specify` | Raciocínio | `specification.md` (EARS + AC) |
| 3 Clarify | `/sdd-clarify` | Raciocínio | `clarifications.md` |
| 4 Design | `/sdd-design` | Raciocínio | `design.md` |
| 5 Tasks | `/sdd-tasks` | Equilibrado | `tasks.md` |
| 6 Analyze | `/sdd-analyze` | Raciocínio | `analysis.md` com `Decisão: APPROVE` |

Se uma skill não aparecer como comando no chat, abra seu arquivo no painel
**Explorer** do Codespaces e peça ao Copilot para segui-lo. Por exemplo, para
`/sdd-specify`, use `.github/skills/sdd-specify/SKILL.md`.

Princípios: `.specs/constitution.md`. Design e componentes: `frontend/DESIGN.md` e `frontend/src/ui`.
Perguntas de negócio são respondidas por você, com base no contrato; o Copilot não decide pelo negócio.
Use Ana (`ana@example.test`) e “Manutenção da sala comercial” nos exemplos.

## Critérios

- Pelo menos três requisitos `REQ-NNN` em formato EARS e três critérios `AC-NNN`, cada um ligado a um requisito, cobrindo sucesso, entrada inválida e vínculo inexistente.
- Decisões `DEC-NNN` registradas e a linha `Revisão humana:` preenchida por você.
- Design com arquitetura em camadas, contratos, componentes de `frontend/src/ui` e mapa REQ → módulo.
- Tarefas `T-NNN` pequenas, cada uma com requisito e verificação.
- `analysis.md` cobre todos os requisitos, contém uma única `Decisão: APPROVE` e registra a versão dos artefatos revisados.

No terminal do Codespaces, valide só os documentos de especificação já preparados.
Por exemplo, depois de Discover, execute:

```bash
npm run verify:specs -- .specs/001-customers-requests --stage discover
```

Nas fases seguintes, substitua `discover` por `specify`, `clarify`, `design` ou
`tasks`, conforme a fase concluída.
Analyze começa com `--stage inputs`, que não exige a própria análise.
Depois de avaliar a cobertura e registrar APPROVE, execute:

```bash
npm run verify:specs -- .specs/001-customers-requests --seal
npm run verify:specs -- --step 1
npm run check
```

O registro de versão detecta alterações posteriores; não comprova autoria ou aprovação humana.
No push, a validação automática confere **estrutura e rastreabilidade**, não a **qualidade**
da especificação. Alterou um documento revisado? Repita a análise na fase Analyze e registre a nova versão antes de codificar.

<details>
<summary>Se houver bloqueio</summary>

Um documento existe, mas não passa? Leia o primeiro erro e volte à fase que o
produz. Confira se cada requisito tem critério, elemento de design e tarefa.
`APPROVE` não corrige lacunas: a análise deve apontá-las antes de aprovar.
Valide a fase atual, sem preencher documentos futuros só para silenciar um erro.
Se precisar de ajuda, comente nesta issue com o comando e a mensagem original.

</details>

## Atividade: seu primeiro commit e push

Na branch `feature/clientes-solicitacoes`, criada na preparação do ambiente, revise e publique os documentos de especificação. Prefira commits separados quando fizer sentido (por exemplo, descoberta/especificação e design/tarefas):

```bash
git status
git diff
git add .specs/001-customers-requests
git diff --cached
git commit -m "docs: especificar clientes e solicitações"
git push -u origin feature/clientes-solicitacoes
```

Confira o resultado da validação na aba **Actions** e volte a esta issue. Aguarde a etapa 2 aparecer antes de continuar na mesma branch. Não abra PR nem faça merge. Nesta etapa não implemente o CRM.
