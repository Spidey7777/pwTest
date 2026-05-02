# Step 4 — Tasks Hook (Firestore real-time)

## Goal
A `useTasks` hook giving the board a real-time list of tasks plus CRUD helpers, all keyed off Firestore. No polling.

## File: `src/hooks/useTasks.ts`

- Subscribe to `collection(db, 'tasks')` ordered by `order` (asc).
- `onSnapshot` streams updates; map docs to `Task[]`.
- Returns `{ tasks, loading, error, addTask, updateTask, deleteTask, moveTask }`.
- `addTask({ title, description, status, priority, assignee })` → `addDoc` with `createdAt: Date.now()`, `order: <next order in column>`, `createdBy: currentUser.uid`.
- `updateTask(id, partial)` → `updateDoc`.
- `deleteTask(id)` → `deleteDoc`.
- `moveTask(id, status, order)` → `updateDoc({ status, order })`.
- Accept current `uid` as parameter so the hook stays decoupled from the auth hook.

## Decisions
- Pure `Date.now()` instead of server timestamps to keep ordering simple in this short-lived demo.
- `order` is a float (or integer); when inserting, use `(prev.order + next.order) / 2` style or just `lastOrder + 1`. Use `lastOrder + 1` for simplicity.

## Done when
- Hook returns typed array + helpers.
- No memory leak (unsubscribe in cleanup).
