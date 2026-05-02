# PromptWars — Step-by-Step Build Plan

Strategy: skip Round 1 warm-up, go straight to Round 2 (full app) since the deliverables of Round 1 are a strict subset of Round 2 and we have ~3 hours. Build incrementally so a deployable version exists at every step.

## Steps

1. **Scaffold project** — Vite React+TS, dependencies, Tailwind, `.gitignore`, project config.
2. **Types & Firebase config** — `src/types/index.ts`, `src/lib/firebase.ts`, `.env.example`.
3. **Auth hook** — `src/hooks/useAuth.ts` with Google Sign-In.
4. **Tasks hook** — `src/hooks/useTasks.ts` with Firestore real-time listeners + CRUD.
5. **Kanban UI** — `Board`, `Column`, `TaskCard` components (semantic + accessible).
6. **Task modal + DnD** — `AddTaskModal` (create/edit/delete) + `@hello-pangea/dnd`.
7. **Gemini AI** — `src/lib/gemini.ts` + `AIPanel` component (workload summary + task suggestions).
8. **App shell** — `App.tsx` wiring auth gate, header, board, AI panel; loading/error states.
9. **Tests** — Vitest (Jest-compatible) setup + 3–5 unit tests on task logic.
10. **Firestore rules** — `firestore.rules` (auth-only read/write).
11. **Dockerfile** — multi-stage build serving on port 8080.
12. **README** — short, with run/deploy instructions.

Each step has its own plan file (`plan/NN-name.md`). Plans are written just-in-time before execution so they reflect what we actually decide along the way.

## Guardrails

- Never commit `.env` or `node_modules`.
- Single branch only.
- Repo size < 10 MB.
- Cloud Run port = 8080.
- Use `gemini-2.0-flash`.
- Lazy / on-demand Gemini calls only (no polling).
