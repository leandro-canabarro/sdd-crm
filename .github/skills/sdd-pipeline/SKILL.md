---
name: sdd-pipeline
description: Use to start or resume a Nexo CRM feature, decide the current SDD phase, enforce gates, and route to the phase skill. Use when the user asks "where are we", "what's next", or starts a new step of the workshop.
---

# SDD pipeline router

Repository-owned workflow for the Nexo CRM training. Exercise steps deliver increments; SDD phases describe how each increment is prepared and built. They are not interchangeable.

## Phases and recommended model class

| # | Phase | Skill | Model class | Artifact in `.specs/NNN-slug/` |
|---|---|---|---|---|
| 0 | Init | `sdd-init` | Balanced | `.specs/constitution.md`, feature folder |
| 1 | Discover | `sdd-discover` | Balanced | `discovery.md` |
| 2 | Specify | `sdd-specify` | Reasoning-focused | `specification.md` |
| 3 | Clarify | `sdd-clarify` | Reasoning-focused | `clarifications.md` |
| 4 | Design | `sdd-design` | Reasoning-focused | `design.md` |
| 5 | Tasks | `sdd-tasks` | Balanced | `tasks.md` |
| 6 | Analyze (gate) | `sdd-analyze` | Reasoning-focused | `analysis.md` |
| 7 | Implement | `sdd-implement` | Balanced | code + tests |
| 8 | Verify | `sdd-verify` | Balanced | `verification.md`; PR only on steps 2, 4, and 6 |

Recommend the model class at the start of each phase; the user picks the concrete model.

## Features and workshop steps

| Feature folder | Branch | First step | Second step |
|---|---|---|---|
| `001-customers-requests` | `feature/clientes-solicitacoes` | Step 1: approved specification | Step 2: working customers and requests, first PR |
| `002-quotes-follow-up` | `feature/orcamentos-acompanhamento` | Step 3: working quotes | Step 4: approved follow-up delta, cloud implementation, second PR |
| `003-quote-validity` | `feature/validade-orcamentos` | Step 5: working validity evolution | Step 6: final demonstration, evidence, third PR |

## Procedure

1. Read `.specs/constitution.md`, `docs/brief.md`, `docs/contract.md`, and the active feature folder.
2. Read the current lesson in `.github/steps/` (for example, `3-quotes.md`). Validate one phase at a time with `npm run verify:specs -- .specs/NNN-slug --stage <phase>`; do not require future artifacts. Use the first failing phase to identify missing specification work. Code implementation and completion require actual test evidence, not just an artifact's existence.
3. State the exercise step, SDD phase, model class, and next skill. Step 1 stops after Analyze. Steps 3, 4, and 5 run a scoped SDD cycle before adding code. Never start Implement without a current, reviewed APPROVE.
4. Discovery, requirements, decisions, design, tasks, constitution, `docs/contract.md`, and `frontend/DESIGN.md` are fingerprinted. Changes invalidate APPROVE; re-run `sdd-analyze`. Task checkbox completion does not invalidate the task definition.
5. Business questions are answered by humans. Record them as `DEC-NNN` with a `Revisão humana:` line; never invent answers.

## Rules

- Artifacts are written in pt-BR from `.specs/_templates/`; IDs stay `REQ-NNN`, `AC-NNN`, `DEC-NNN`, `T-NNN`.
- Do not implement future features or alter verifiers or workflows to pass a check.
- Report real command results only.
- `npm run verify:specs -- --step N` validates the cumulative artifacts for the current increment. Only step 6 requires `docs/delivery.md` and ends the exercise. Steps 1, 3, and 5 advance on a validated push; steps 2 and 4 advance only after a validated merge.
