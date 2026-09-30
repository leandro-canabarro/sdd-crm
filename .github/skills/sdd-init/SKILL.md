---
name: sdd-init
description: Use at the start of a feature to confirm the project constitution and create the feature folder from templates. Phase 0 (Init) of the SDD pipeline.
---

# Phase 0 - Init

Recommended model class: Balanced.

## Do

1. Read `.specs/constitution.md`. Do not edit it unless the user explicitly asks; if a request conflicts with it, say so.
2. Confirm which feature applies (see the table in `sdd-pipeline`) and that the matching branch is checked out from an updated `main`.
3. Create `.specs/NNN-slug/` and copy missing files from `.specs/_templates/` (`discovery`, `specification`, `clarifications`, `design`, `tasks`, `analysis`; add `verification` when reaching Verify). Never overwrite existing feature work when resuming or preparing a delta.
4. Do not fill any content yet. Placeholders `[PREENCHER]` must remain until the owning phase.

## Done when

The folder exists with all templates and the user knows the next phase is `sdd-discover`.

## Do not

Write requirements, design, or code in this phase.
