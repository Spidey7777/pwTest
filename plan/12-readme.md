# Step 12 — README

## Goal
Short README that lets a stranger run the app locally and deploy it. Minimal, no fluff.

## Sections
1. **What it is** — 2 sentences (Kanban with real-time sync + Gemini summarization).
2. **Stack** — bullet list (React+TS, Firestore, Firebase Auth, Gemini, Cloud Run).
3. **Run locally** — copy `.env.example` to `.env`, fill, `npm install`, `npm run dev`.
4. **Test** — `npm run test:run`.
5. **Deploy** — gcloud command from PROMPTWARS_PLAN.md, with a note about `--build-env-vars-file`.
6. **Firestore rules** — paste contents of `firestore.rules`.

Keep total under ~80 lines.

## Done when
- README.md exists, no broken commands.
