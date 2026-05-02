# Step 1 — Scaffold Project

## Goal
A Vite + React + TypeScript app named `team-collab` with Tailwind, all required dependencies, and a clean `.gitignore`. Should `npm run build` cleanly with a placeholder `App.tsx`.

## Actions

1. `npm create vite@latest . -- --template react-ts` (in repo root) — answer "y" to non-empty dir if prompted; `package.json` will be `team-collab`.
2. Install runtime deps: `firebase`, `@hello-pangea/dnd`.
3. Install dev deps: `tailwindcss`, `postcss`, `autoprefixer`, `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`.
4. Init Tailwind: `npx tailwindcss init -p` and configure `content` glob + `index.css` directives.
5. Write `.gitignore` (covering `node_modules`, `.env*`, `dist`, `.firebase`, `.DS_Store`).
6. Write `.env.example` with the required keys (no real values).
7. Set Vite dev port irrelevant — but ensure `vite preview --port 8080` would work; we'll handle prod port via Docker `serve`.
8. Replace `src/App.tsx` with a placeholder shell so build succeeds.
9. Add npm scripts: `dev`, `build`, `preview`, `test` (vitest), `test:run` (vitest run).

## Files written
- `package.json` (via Vite)
- `tsconfig.json` (via Vite)
- `vite.config.ts` (configure vitest + jsdom)
- `tailwind.config.js`, `postcss.config.js`
- `src/index.css` (Tailwind directives)
- `src/App.tsx` (placeholder)
- `.gitignore`
- `.env.example`

## Done when
- `npm run build` succeeds.
- `node_modules` is ignored.
- No `.env` exists yet (only `.env.example`).
