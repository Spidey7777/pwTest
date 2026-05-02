# Step 5 — Kanban UI

## Goal
Three-column Kanban board rendered from props with semantic, accessible markup. No drag-and-drop or modal yet — pure visual + click handlers.

## Components

### `src/components/Board.tsx`
- Props: `{ tasks, onAddTask(status), onEditTask(task), onDeleteTask(id), onMoveTask(id, status, order) }`.
- Renders `<section aria-label="Kanban board">` with three `<Column>` children driven by `COLUMN_ORDER`.

### `src/components/Column.tsx`
- Props: `{ status, tasks, onAddTask, onEditTask, onDeleteTask }`.
- Header: `<h2>` with column label + count badge.
- "Add task" button (`aria-label="Add task to <column>"`) calls `onAddTask(status)`.
- Renders sorted `<TaskCard>` list inside `<ul>` (each card wrapped in `<li>`).

### `src/components/TaskCard.tsx`
- Props: `{ task, onEdit, onDelete }`.
- `<article>` with title, optional description, assignee, priority pill (color-coded).
- Edit & delete buttons with aria-labels.
- Keyboard: card is focusable; Enter triggers edit.

## Styling
- Tailwind utility classes only.
- Column: `flex-1 min-w-0 bg-white rounded-lg shadow-sm`.
- Priority pill colors: high=red, medium=amber, low=emerald (use 100/700 shades).

## Done when
- Renders cleanly with mock data.
- Tab order is sensible.
