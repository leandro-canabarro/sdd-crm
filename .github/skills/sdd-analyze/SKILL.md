---
name: sdd-analyze
description: Use as the gate before implementation to cross-check requirements, design, and tasks and decide APPROVE, CHANGES_NEEDED, or BLOCK. Phase 6 (Analyze) of the SDD pipeline.
---

# Phase 6 - Analyze (gate)

Recommended model class: Reasoning-focused. Only inspect; do not edit specification, design, or tasks in this phase.

## Do

1. Run `npm run verify:specs -- .specs/NNN-slug --stage inputs`. It checks only Discover through Tasks, without requiring the analysis you are about to write. Resolve real failures in their owning phase first.
2. Build the coverage table in `analysis.md`: REQ -> AC -> design element -> task -> gap.
3. Look for: requirements without tests, tasks without requirements, design that contradicts `docs/contract.md`, `frontend/DESIGN.md`, or `.specs/constitution.md`, impacts on earlier features' criteria, scope creep into future steps.
4. Write **Riscos e contradições** with real findings only (none is valid).
5. End with exactly one line: `Decisão: APPROVE`, `Decisão: CHANGES_NEEDED`, or `Decisão: BLOCK`.
   - APPROVE: full coverage, no contradictions, input verifier green.
   - CHANGES_NEEDED: fixable gaps; list them and return to the owning phase.
   - BLOCK: unresolved business question or contract conflict.

## Done when

After reviewing the actual artifacts and recording APPROVE, run `npm run verify:specs -- .specs/NNN-slug --seal`, then `npm run verify:specs -- .specs/NNN-slug`. The first command records their fingerprint in `analysis.md`; it does not constitute a signature, prove human approval, or replace semantic review.

Only a current, structurally valid APPROVE opens `sdd-implement`. Never seal BLOCK or CHANGES_NEEDED. Later changes to source artifacts, the constitution, the product contract, or the shared design require a new analysis; task checkbox completion does not. Presenter schedules are not approval inputs.
