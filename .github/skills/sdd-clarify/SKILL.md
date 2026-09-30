---
name: sdd-clarify
description: Use to resolve ambiguities and trade-offs in the specification with a human before design. Phase 3 (Clarify) of the SDD pipeline.
---

# Phase 3 - Clarify

Recommended model class: Reasoning-focused (ambiguity reduction and trade-off discovery).

## Do

1. Re-read `specification.md` hunting for: undefined terms, missing error cases, boundary values (empty, whitespace, duplicates, unsafe integers, dates at the day boundary), conflicts with the contract or earlier features.
2. For each finding, either answer it from the contract (cite the section) or ask the human with 2-3 options and a recommendation. Wait for the answer.
3. Record in `clarifications.md`: a `DEC-NNN` row per decision (question, decision, origin), list unresolved items as `[ABERTA]`, and update `specification.md` when a decision changes it.
4. When every item is resolved, write `Nenhuma.` under **Perguntas abertas** and add `Revisão humana: <who, when>` after the human confirmed.

## Done when

No `[ABERTA]` remains and the human review line is present.
Run `npm run verify:specs -- .specs/NNN-slug --stage clarify`. This validates recorded structure, not the reviewer's identity.

## Do not

Fill the review line without a real confirmation, or decide business rules yourself.
