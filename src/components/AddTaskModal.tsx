import { useEffect, useRef, useState } from 'react';
import type { Task, TaskInput, TaskPriority, TaskStatus } from '../types';
import { COLUMN_LABELS, COLUMN_ORDER, PRIORITY_LABELS } from '../types';
import { suggestDescription } from '../lib/gemini';

interface Props {
  open: boolean;
  initial?: Task;
  defaultStatus?: TaskStatus;
  onClose: () => void;
  onSubmit: (values: TaskInput) => Promise<void> | void;
  onDelete?: (id: string) => Promise<void> | void;
}

const priorities: TaskPriority[] = ['low', 'medium', 'high'];

export default function AddTaskModal({
  open,
  initial,
  defaultStatus,
  onClose,
  onSubmit,
  onDelete,
}: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [assignee, setAssignee] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [status, setStatus] = useState<TaskStatus>('todo');
  const [submitting, setSubmitting] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const titleRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setTitle(initial?.title ?? '');
    setDescription(initial?.description ?? '');
    setAssignee(initial?.assignee ?? '');
    setPriority(initial?.priority ?? 'medium');
    setStatus(initial?.status ?? defaultStatus ?? 'todo');
    setError(null);
    setSubmitting(false);
    setAiLoading(false);
    setTimeout(() => titleRef.current?.focus(), 0);
  }, [open, initial, defaultStatus]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required.');
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      await onSubmit({
        title: title.trim(),
        description: description.trim(),
        assignee: assignee.trim(),
        priority,
        status,
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save task.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSuggest = async () => {
    if (!title.trim()) {
      setError('Add a title first to get a suggestion.');
      return;
    }
    setError(null);
    setAiLoading(true);
    try {
      const text = await suggestDescription(title.trim());
      setDescription(text);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'AI suggestion failed.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!initial || !onDelete) return;
    if (!window.confirm(`Delete "${initial.title}"?`)) return;
    setSubmitting(true);
    try {
      await onDelete(initial.id);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={initial ? 'Edit task' : 'Add task'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-lg bg-white p-5 shadow-xl"
      >
        <h2 className="text-lg font-semibold text-slate-900">
          {initial ? 'Edit task' : 'New task'}
        </h2>
        <div className="mt-3 space-y-3">
          <label className="block text-sm">
            <span className="text-slate-700">Title</span>
            <input
              ref={titleRef}
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </label>
          <label className="block text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-700">Description</span>
              <button
                type="button"
                onClick={handleSuggest}
                disabled={aiLoading}
                className="text-xs font-medium text-indigo-600 hover:underline disabled:opacity-50"
                aria-label="Suggest description with Gemini AI"
              >
                {aiLoading ? 'Thinking…' : '✨ Suggest with AI'}
              </button>
            </div>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </label>
          <label className="block text-sm">
            <span className="text-slate-700">Assignee</span>
            <input
              type="text"
              value={assignee}
              onChange={(e) => setAssignee(e.target.value)}
              placeholder="e.g. Alex"
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-sm">
              <span className="text-slate-700">Priority</span>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              >
                {priorities.map((p) => (
                  <option key={p} value={p}>
                    {PRIORITY_LABELS[p]}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm">
              <span className="text-slate-700">Status</span>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as TaskStatus)}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              >
                {COLUMN_ORDER.map((s) => (
                  <option key={s} value={s}>
                    {COLUMN_LABELS[s]}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
        {error && (
          <p
            role="alert"
            className="mt-3 rounded-md bg-red-50 px-3 py-2 text-xs text-red-700"
          >
            {error}
          </p>
        )}
        <div className="mt-5 flex items-center justify-between">
          <div>
            {initial && onDelete && (
              <button
                type="button"
                onClick={handleDelete}
                disabled={submitting}
                className="text-xs font-medium text-red-600 hover:underline disabled:opacity-50"
              >
                Delete
              </button>
            )}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              {submitting ? 'Saving…' : initial ? 'Save' : 'Create'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
