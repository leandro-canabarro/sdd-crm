---
name: sdd-discover
description: Use to gather context and surface business and technical questions before writing requirements. Phase 1 (Discover) of the SDD pipeline.
---

# Phase 1 - Discover

Recommended model class: Balanced (context synthesis and user-facing questions).

## Do

1. Read `docs/brief.md`, `docs/contract.md`, `.specs/constitution.md`, existing specs under `.specs/`, and the code the feature will touch (`backend/src`, `frontend/src/ui`).
2. Fill `discovery.md`:
   - **Contexto**: user, problem, task made possible, with the Ana / Oficina Horizonte case.
   - **Perguntas de negócio**: only what a person from the business can answer; exclude anything the contract already decides.
   - **Perguntas técnicas**: free decisions (screen organization, module boundaries, error wording).
   - **Fora de escopo**: explicit non-goals, including future steps.
3. Ask the user the business questions (use the structured question tool when available). Wait for answers; never answer for the business.

## Done when

`discovery.md` has no placeholders and every question is either answered or carried to `clarifications.md`.
Run `npm run verify:specs -- .specs/NNN-slug --stage discover`.

## Do not

Write requirements or propose a design here. Do not read ahead to future features.
