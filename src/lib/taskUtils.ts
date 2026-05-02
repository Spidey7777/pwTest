import { COLUMN_ORDER, PRIORITY_RANK, type Task, type TaskStatus } from '../types';

export function groupByStatus(tasks: Task[]): Record<TaskStatus, Task[]> {
  const out: Record<TaskStatus, Task[]> = {
    todo: [],
    'in-progress': [],
    done: [],
  };
  for (const t of tasks) {
    if (out[t.status]) out[t.status].push(t);
  }
  for (const status of COLUMN_ORDER) {
    out[status].sort((a, b) => a.order - b.order);
  }
  return out;
}

export function sortByPriority(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    const p = PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
    if (p !== 0) return p;
    return a.order - b.order;
  });
}

export function reorderForDrag(
  tasks: Task[],
  movedId: string,
  source: { status: TaskStatus; index: number },
  destination: { status: TaskStatus; index: number },
): { id: string; status: TaskStatus; order: number }[] {
  const moved = tasks.find((t) => t.id === movedId);
  if (!moved) return [];

  if (source.status === destination.status) {
    const list = tasks
      .filter((t) => t.status === source.status)
      .sort((a, b) => a.order - b.order)
      .filter((t) => t.id !== movedId);
    list.splice(destination.index, 0, moved);
    return list.map((t, i) => ({ id: t.id, status: source.status, order: i + 1 }));
  }

  const sourceList = tasks
    .filter((t) => t.status === source.status && t.id !== movedId)
    .sort((a, b) => a.order - b.order);
  const destList = tasks
    .filter((t) => t.status === destination.status && t.id !== movedId)
    .sort((a, b) => a.order - b.order);
  destList.splice(destination.index, 0, moved);

  const updates: { id: string; status: TaskStatus; order: number }[] = [];
  sourceList.forEach((t, i) => {
    updates.push({ id: t.id, status: source.status, order: i + 1 });
  });
  destList.forEach((t, i) => {
    updates.push({ id: t.id, status: destination.status, order: i + 1 });
  });
  return updates;
}

export function formatTasksForPrompt(tasks: Task[]): string {
  if (tasks.length === 0) return '(no tasks)';
  return tasks
    .map(
      (t) =>
        `[${t.status}] ${t.title} — assignee: ${t.assignee || 'unassigned'}, priority: ${t.priority}${
          t.description ? `\n    notes: ${t.description}` : ''
        }`,
    )
    .join('\n');
}
