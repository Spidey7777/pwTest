# Step 9 — Tests

## Goal
3–5 unit tests under `src/__tests__/` exercising pure task logic. Runs via `npm run test:run` headlessly.

## Tests

1. **`tasks.test.ts` — column grouping**: given a `Task[]`, `groupByStatus` returns three buckets ordered by `order`.
2. **`tasks.test.ts` — reorder on move**: helper that recomputes orders after a drag returns a stable sequence.
3. **`tasks.test.ts` — priority sort**: tie-breaker by priority works (high → low).
4. **`gemini.test.ts` — prompt formatting**: `summarizeWorkload`'s prompt builder includes title, status, assignee, priority for each task.
5. **`TaskCard.test.tsx`** (RTL): renders title and priority pill; clicking edit calls handler.

## Implementation note
- Pure helpers should live in `src/lib/taskUtils.ts` to be testable without Firebase.
- Mock `fetch` for the Gemini test (or just test the prompt builder by extracting it).

## Done when
- `npm run test:run` exits 0 with at least 4 tests passing.
