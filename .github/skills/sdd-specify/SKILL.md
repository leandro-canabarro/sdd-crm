---
name: sdd-specify
description: Use to write EARS requirements and Given/When/Then acceptance criteria for the current feature. Phase 2 (Specify) of the SDD pipeline.
---

# Phase 2 - Specify

Recommended model class: Reasoning-focused (EARS wording and acceptance criteria need precision).

## Do

1. Read `discovery.md` and the contract sections for this feature.
2. Fill `specification.md`:
   - **Requisitos**: one per line, `REQ-NNN`, EARS pattern in pt-BR with "deve" (`Quando <trigger>, o sistema deve <response>.`, `Se <condition>, ...`, `Enquanto <state>, ...`). One behavior per requirement, testable, no implementation detail.
   - **Critérios de aceite**: one per line, `AC-NNN (REQ-NNN) Dado ... Quando ... Então ...`, with concrete data (Ana, `ana@example.test`, R$ 1.250,50). Cover success, invalid input, and missing link for every behavior.
3. Reference `docs/contract.md`; do not copy it. Every contract rule that affects the feature must map to at least one requirement.
4. Keep scope to one vertical slice (UI + API + database). Mark impacts on earlier features' criteria explicitly.

## Done when

At least three requirements and three criteria exist, every AC cites a REQ, and no placeholder remains. Unknowns go to `clarifications.md` as `[ABERTA]`, not guesses.
Run `npm run verify:specs -- .specs/NNN-slug --stage specify`. Preserve existing IDs when evolving a feature; append IDs rather than renumbering or deleting earlier criteria.

## Do not

Choose frameworks, tables, or components (that is Design).
