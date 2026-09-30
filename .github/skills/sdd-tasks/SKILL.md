---
name: sdd-tasks
description: Use to break the approved design into small ordered vertical tasks with verification steps. Phase 5 (Tasks) of the SDD pipeline.
---

# Phase 5 - Tasks

Recommended model class: Balanced (structured work breakdown under clear constraints).

## Do

Fill `tasks.md` under **Tarefas**:
- One line per task in pt-BR: `- [ ] T-NNN <action> (REQ-NNN[, REQ-NNN]) — verificação: <command or observable check>`.
- Order by real dependency: persistence and rules first, then API, then UI. Test tasks accompany the behavior they verify, written before or with it.
- Each task is small enough for one commit and touches the files named in `design.md`.
- Every REQ must have at least one task. Include a final task for verification evidence.

## Done when

Every REQ is covered, every task has a verification, no placeholder remains.
Run `npm run verify:specs -- .specs/NNN-slug --stage tasks`.

## Do not

Add work that has no requirement. Do not schedule future features.
