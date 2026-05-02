import { type KeyboardEvent } from 'react';
import type { Task, TaskPriority } from '../types';

const priorityClasses: Record<TaskPriority, string> = {
  high: 'bg-red-100 text-red-700 ring-red-200',
  medium: 'bg-amber-100 text-amber-700 ring-amber-200',
  low: 'bg-emerald-100 text-emerald-700 ring-emerald-200',
};

interface Props {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  dragHandleProps?: Record<string, unknown>;
}

export default function TaskCard({ task, onEdit, onDelete, dragHandleProps }: Props) {
  const handleKey = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onEdit(task);
    }
  };

  return (
    <article
      className="group rounded-md border border-slate-200 bg-white p-3 shadow-sm hover:border-slate-300 focus-within:ring-2 focus-within:ring-indigo-500"
      aria-label={`Task: ${task.title}`}
      tabIndex={0}
      onKeyDown={handleKey}
      {...(dragHandleProps ?? {})}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-medium leading-snug text-slate-900">{task.title}</h3>
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ring-1 ring-inset ${priorityClasses[task.priority]}`}
          aria-label={`Priority: ${task.priority}`}
        >
          {task.priority}
        </span>
      </div>
      {task.description && (
        <p className="mt-1 line-clamp-3 text-xs text-slate-600">{task.description}</p>
      )}
      <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
        <span aria-label={`Assigned to ${task.assignee || 'unassigned'}`}>
          {task.assignee || 'unassigned'}
        </span>
        <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
          <button
            type="button"
            onClick={() => onEdit(task)}
            className="rounded px-1.5 py-0.5 text-indigo-600 hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label={`Edit task ${task.title}`}
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => onDelete(task.id)}
            className="rounded px-1.5 py-0.5 text-red-600 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500"
            aria-label={`Delete task ${task.title}`}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
