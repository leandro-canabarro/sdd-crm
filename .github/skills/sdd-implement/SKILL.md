---
name: sdd-implement
description: Use to implement an APPROVED feature task by task with tests, following the standard architecture and design system. Phase 7 (Implement) of the SDD pipeline.
---

# Phase 7 - Implement

Recommended model class: Balanced (iterate with build, test, and lint feedback).

## Preconditions

`analysis.md` says `Decisão: APPROVE`, its artifact fingerprint is current, and `npm run verify:specs -- .specs/NNN-slug` passes. Otherwise stop and return to `sdd-analyze`. Step 1 never authorizes implementation; wait for step 2.

## Do

1. Take tasks from `tasks.md` in order. For new behavior, write or update a focused test first, run it, and confirm the expected behavioral failure before implementing. Missing dependencies, syntax errors, or a missing legacy fixture are preparation failures, not evidence of the business rule. Implement, rerun the same test, then run `npm run check`. Record actual red/green results; never manufacture a failure for already-correct behavior.
2. Follow `design.md` and the standard architecture: backend `modules/<domain>/{routes,service,repository}.ts`; frontend `features/<domain>` composing `frontend/src/ui`; no parallel CSS; `AppError` for failures; cents and business-calendar dates.
3. Keep exact accessible names from `docs/contract.md`. Show loading, empty, error, and success states.
4. Run `WORKSHOP_STEP=N npm run test:acceptance` and `WORKSHOP_STEP=N npm run test:e2e` for the current step. On step 5, first author `tests/fixtures/pre-validity.sql` from the integrated step-4 schema and migration metadata, with the fictional records in the contract. The acceptance suite must open that legacy database with the new application and verify migration and later restarts. A fresh current-schema database is not migration evidence. Never edit verifiers or workflows to pass.
5. Commit in small steps: specification, implementation, and tests separately when each changed.
6. Mark finished tasks in `tasks.md` (`[x]`) only after their verification really ran.
7. Use `sdd-verify` to record the current increment, including steps 3 and 5. Only step 6 produces the final delivery document.

## Block B special case

The delegation of "próximos contatos" to the Coding Agent follows `.github/steps/4-follow-up.md`: do not edit the branch concurrently; afterwards check the diff and `git pull --ff-only`.

## Do not

Implement anything outside the approved tasks, or future steps.
