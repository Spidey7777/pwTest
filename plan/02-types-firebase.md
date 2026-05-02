# Step 2 — Types & Firebase Config

## Goal
Shared TypeScript types and a single Firebase initialization point that exports the app, auth, and Firestore handles for the rest of the app to import.

## Files

### `src/types/index.ts`
- `TaskStatus = 'todo' | 'in-progress' | 'done'`
- `TaskPriority = 'low' | 'medium' | 'high'`
- `Task` shape: `id`, `title`, `description`, `status`, `priority`, `assignee` (string, free-text), `createdAt` (number millis), `order` (number, for column ordering), `createdBy` (uid).
- `User` shape: `uid`, `displayName`, `email`, `photoURL`.
- `COLUMN_ORDER: TaskStatus[]` constant and `COLUMN_LABELS: Record<TaskStatus,string>` for UI.

### `src/lib/firebase.ts`
- Read all `VITE_FIREBASE_*` env vars.
- Validate at module load: throw a descriptive error if any required key is missing **only if any are present** (i.e., gracefully handle dev with no `.env` — then export `null`-equivalent guards). Decision: if missing, log a warning and let downstream calls fail. We won't crash the app at import, so dev without `.env` still renders shell.
- Export `app`, `auth`, `db` (Firestore), `googleProvider`.

## Done when
- Type imports compile.
- `firebase.ts` builds without referencing missing modules.
- No secrets in source.
