# Nexo CRM workshop - repository instructions

Educational starting application for a Spec-Driven Development (SDD) workshop. It is not a finished application.

## Workflow (mandatory)

- Follow the SDD skills in `.github/skills/` in order: `sdd-init` -> `sdd-discover` -> `sdd-specify` -> `sdd-clarify` -> `sdd-design` -> `sdd-tasks` -> `sdd-analyze` -> `sdd-implement` -> `sdd-verify`. `sdd-pipeline` routes and enforces the gates.
- Artifacts live in `.specs/NNN-slug/` (templates in `.specs/_templates/`, principles in `.specs/constitution.md`). Never write production code before `analysis.md` says `Decisão: APPROVE`.
- Work only on the step the participant names. Read `docs/brief.md`, `docs/contract.md`, and the feature's spec first. Do not implement future steps.
- Ask the participant to review decisions before coding. Business answers come from people, recorded as `DEC-NNN` with `Revisão humana:`.
- Never include training durations or timeboxes in participant lessons, generated responses, specifications, the README, or product UI. Business dates and fixed test clocks are not training schedules.

## Features and branches (one issue, three branches)

| Feature | Branch | Steps |
|---|---|---|
| `001-customers-requests` | `feature/clientes-solicitacoes` | 1-2 |
| `002-quotes-follow-up` | `feature/orcamentos-acompanhamento` | 3-4 |
| `003-quote-validity` | `feature/validade-orcamentos` | 5-6 |

- Create each branch from an up-to-date `main` after the previous block's validated merge. Keep specification, implementation, and test commits separate when each really changed.
- Each lesson in `.github/steps/` owns its deliverable. Step 1 delivers an approved specification; steps 2-5 deliver working increments; step 6 verifies the complete delivery. SDD phases run inside those steps. Every code change needs reviewed source artifacts and a current `analysis.md` fingerprint (`--seal` after analysis).
- Steps 1, 3, and 5 advance on validated push. Steps 2 and 4 advance only after the block PR passes checks and merges. Step 6 alone validates `docs/delivery.md` and closes the exercise after its validated merge. All three PRs require Copilot Code Review and human evaluation.
- Step 4: the participant approves the spec and opens the PR as draft; the Coding Agent implements only "next contacts" in that PR. Do not create extra branches, PRs, or issues, and do not implement validity. The delegation comment with approved criteria authorizes only that bounded work, not the merge. Do not edit the branch concurrently; afterwards inspect the diff and `git pull --ff-only`.
- Do not publish or merge without authorization. Do not use issue-closing keywords; the toolkit closes the issue after the final validated merge.

## Architecture (same for everyone)

- TypeScript strict, React, Express, local SQLite, npm (preserve the lockfile).
- Backend: `backend/src/modules/<domain>/{routes,service,repository}.ts`; shared code in `backend/src/shared`. Only repositories touch SQLite. Failures use `AppError`. Preserve `createApp({ dbPath, today })` and the health endpoint.
- Frontend: `frontend/src/ui` (design system), `frontend/src/features/<domain>`, `frontend/src/app`. Read `frontend/PRODUCT.md` and `frontend/DESIGN.md`. Compose existing components; no parallel CSS.
- Money in integer cents; business dates in `America/Sao_Paulo`; tests use a fixed clock.
- Steps 5-6 require `tests/fixtures/pre-validity.sql`, authored from the step-4 schema and migration metadata with the fictional records in `docs/contract.md`. The acceptance suite seeds it before starting the current application and checks an actual upgrade and later restarts. Do not supply future domain code or replace this with a fresh current-schema database.
- No authentication, external services, PDF, or real sending in the core.

## Integrity

- Never alter verifiers, workflows, or `scripts/verify-specs.mjs` to bypass a failure.
- Explicit errors in API and UI; no fake success, no silent catch.
- Never invent test runs, review findings, or links. AI confirmation is not evidence.
- Documentation and UI text are pt-BR; identifiers, IDs, skills, and agent instructions are en-US.

## Commands

`npm ci`, `npm run dev`, `npm run check`, `npm run verify:specs -- .specs/NNN-slug --stage <phase|inputs|spec|increment>`, `npm run verify:specs -- .specs/NNN-slug --seal`, `npm run verify:specs -- --step N`, `WORKSHOP_STEP=N npm run test:acceptance`, `WORKSHOP_STEP=N npm run test:e2e`.
