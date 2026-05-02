# Step 8 — App Shell

## Goal
`App.tsx` ties everything together: auth gate → header → board + AI panel.

## Layout
- `<header>` — app title, signed-in user info, Sign Out button.
- Main: two-column on lg+ (`<aside>` AI panel left or right, `<section>` board fills the rest), single column on small screens.
- If unauthenticated: centered Sign-In card.
- Loading auth: skeleton.

## Behavior
- Use `useAuth()` for user state.
- Use `useTasks(user?.uid)` for tasks (returns empty + noop helpers when no uid).
- Modal state in App: `{ mode: 'closed' | 'add' | 'edit', initial?: Task, defaultStatus?: TaskStatus }`.
- Pass handlers down to Board.

## Done when
- Sign-in flow works (or fails gracefully without env).
- Board renders, modal opens/closes, AI panel renders.
