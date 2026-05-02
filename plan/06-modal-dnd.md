# Step 6 — Modal + Drag and Drop

## Goal
Add `AddTaskModal` for creating/editing tasks, and integrate `@hello-pangea/dnd` so cards can be dragged between columns.

## `src/components/AddTaskModal.tsx`
- Props: `{ open, initial?: Task, onClose(), onSubmit(values), onDelete?(id) }`.
- Controlled form: title (required), description, assignee, priority, status.
- Tailwind dialog (overlay + centered card). Focus trap minimal: focus first input on open; close on Escape.
- "AI suggest description" button — calls Gemini helper (added in step 7); show spinner when pending.

## DnD wiring (in `Board.tsx`)
- Wrap board in `<DragDropContext onDragEnd={handleDragEnd}>`.
- Each column → `<Droppable droppableId={status}>`.
- Each card → `<Draggable draggableId={task.id} index={i}>`.
- `handleDragEnd`: compute new status + order from destination, call `onMoveTask`.
- Order calc: place between neighbors using midpoint or recompute integer indexes — pick simple integer reindex per column for readability.

## Accessibility
- DnD library provides keyboard support out of the box; ensure `aria-label` on draggable handles.

## Done when
- Drag between columns persists to Firestore (visible after listener echoes back).
- Modal opens via Add and Edit, submits update to Firestore, closes on success.
