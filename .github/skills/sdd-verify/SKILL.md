---
name: sdd-verify
description: Use after implementation to confront the delivery with each acceptance criterion, record real evidence, and prepare the pull request and reviews. Phase 8 (Verify) of the SDD pipeline.
---

# Phase 8 - Verify

Recommended model class: Balanced.

## Do

1. Copy `.specs/_templates/verification.md` to the feature folder if missing and fill it:
   - **Evidências**: one line per criterion, using the exact separator `→`: `AC-001 → api.test.ts → <actual result in pt-BR>`. Distinguish executed from only inspected.
   - **Comandos executados**: exact command, date, result, including failures and their fixes.
   - **Revisão humana**: who reviewed, plus real links to Copilot Code Review, agent sessions, and checks.
2. Compare the diff against `main` with every REQ/AC; list divergences in rules, error handling, persistence, and interface. Suggestions are proposals; apply them only after human evaluation.
3. Run the current step's acceptance and browser tests. Explore the changed screens in the running application on mobile and desktop: complete the real task, check keyboard navigation, loading, empty and error states, and compare the composition with `/?preview=ui`. The reference preview alone does not verify a delivered feature. Record what was actually executed; if browser access is unavailable, mark the exploration as pending, not passed.
4. On step 6 only, create or update `docs/delivery.md` **before** running the cumulative artifact check. Use the exact level-2 headings `Cenário`, `Critérios`, `Resultado`, `Limitações`, and `Revisões e integrações`. Cover the complete journey, the three PRs, cloud session, reviews, checks, persistence, legacy migration, and failure paths. Mark the final PR and review as pending until they exist; do not fabricate links or claim completion.
5. Run `npm run verify:specs -- --step N` for the current exercise step. This validates that increment and earlier artifacts; it does not claim the whole product is complete.
6. On steps 3 and 5, prepare a commit/push and wait for the next lesson; do not open an extra PR. On steps 2, 4, and 6, prepare the block PR to `main`, request Copilot Code Review, evaluate it as a human, record the real links, and wait for green checks. Update the evidence and rerun affected checks after corrections.
7. Do not merge or publish without explicit authorization. Do not use issue-closing keywords; only the final validated merge closes the exercise.

## Honesty rules

Never invent findings or executions. No findings is a valid outcome. AI confirmation is not evidence.
