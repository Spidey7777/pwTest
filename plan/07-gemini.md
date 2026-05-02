# Step 7 — Gemini AI

## Goal
Two AI features powered by Gemini 2.0 Flash:
1. **Workload summary** — surfaced via `AIPanel` button.
2. **Smart description suggestion** — surfaced inside `AddTaskModal`.

## `src/lib/gemini.ts`
- `callGemini(prompt: string): Promise<string>` — single helper that POSTs to `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=<env>`.
- Throws on missing API key or non-OK response.
- Extracts `data.candidates[0].content.parts[0].text` defensively.
- `summarizeWorkload(tasks: Task[]): Promise<string>` — formats tasks then calls helper.
- `suggestDescription(title: string): Promise<string>` — short prompt for a 1-2 sentence description.

## `src/components/AIPanel.tsx`
- Props: `{ tasks: Task[] }`.
- "Summarize workload" button → calls `summarizeWorkload`, shows result in a styled `<section>` with `aria-live="polite"`.
- Loading + error states.

## Done when
- With a valid `VITE_GEMINI_API_KEY`, button returns text.
- Without key, button shows a friendly error.
