---
name: sdd-design
description: Use to turn the clarified specification into architecture, contracts, UI composition, and a traceability map. Phase 4 (Design) of the SDD pipeline.
---

# Phase 4 - Design

Recommended model class: Reasoning-focused (architecture decisions need traceability and trade-off analysis).

## Standard architecture (the same for every participant)

- Backend: `backend/src/modules/<domain>/{routes,service,repository}.ts`. Routes parse HTTP and call the service; services hold rules and throw `AppError` (`backend/src/shared/errors.ts`); only repositories touch SQLite. Mount routers in `createApp`; keep `createApp({ dbPath, today })` and `/api/health`. Use `businessToday` from `shared/clock.ts`.
- Frontend: `frontend/src/features/<domain>/{api.ts,use<Thing>.ts,<Component>.tsx}`; screens compose components from `frontend/src/ui` only. Read `frontend/DESIGN.md` and `frontend/PRODUCT.md` first. A new shared component needs a justification in `design.md`.
- Use the shared reference at `/?preview=ui` for composition, including form/list columns, fields, status badges, errors, and empty states. It is a fictional component demonstration, not a working CRM.
- Money in integer cents, formatted with `formatMoney`; labels and accessible names exactly as in `docs/contract.md`.

## Do

Fill `design.md`:
- **Arquitetura**: modules, tables and migrations, where each rule lives, and one real trade-off considered.
- **Contratos**: routes, payloads, status codes, error codes for this feature (reference the contract).
- **Componentes de UI**: each screen with the `ui` components it composes, states (loading, empty, error, success), keyboard path.
- **Rastreabilidade**: every `REQ-NNN` mapped to a module, route, or component.

## Done when

Every REQ appears in the traceability section and no placeholder remains.
Run `npm run verify:specs -- .specs/NNN-slug --stage design`.

## Do not

Write production code or create new design tokens.
