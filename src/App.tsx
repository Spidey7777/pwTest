import { useMemo, useState } from 'react';
import { useAuth } from './hooks/useAuth';
import { useTasks } from './hooks/useTasks';
import Board from './components/Board';
import AddTaskModal from './components/AddTaskModal';
import AIPanel from './components/AIPanel';
import type { Task, TaskInput, TaskStatus } from './types';

type ModalState =
  | { mode: 'closed' }
  | { mode: 'add'; defaultStatus: TaskStatus }
  | { mode: 'edit'; task: Task };

export default function App() {
  const { user, loading: authLoading, error: authError, signIn, signOut, ready } = useAuth();
  const { tasks, loading: tasksLoading, error: tasksError, addTask, updateTask, deleteTask } =
    useTasks(user?.uid);
  const [modal, setModal] = useState<ModalState>({ mode: 'closed' });

  const initials = useMemo(() => {
    const name = user?.displayName ?? user?.email ?? '';
    return name
      .split(/\s+/)
      .filter(Boolean)
      .map((p) => p[0]?.toUpperCase() ?? '')
      .slice(0, 2)
      .join('');
  }, [user]);

  if (authLoading) {
    return (
      <main className="flex h-full items-center justify-center" aria-busy="true">
        <p className="text-sm text-slate-500">Loading…</p>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="flex h-full items-center justify-center px-4">
        <section
          aria-label="Sign in"
          className="w-full max-w-sm rounded-xl bg-white p-6 shadow-md ring-1 ring-slate-200"
        >
          <h1 className="text-xl font-semibold text-slate-900">Team Collab</h1>
          <p className="mt-1 text-sm text-slate-600">
            Real-time Kanban with AI workload summaries.
          </p>
          <button
            type="button"
            onClick={signIn}
            disabled={!ready}
            className="mt-4 w-full rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Sign in with Google"
          >
            Sign in with Google
          </button>
          {!ready && (
            <p className="mt-3 text-xs text-amber-700">
              Firebase env vars are missing. Copy <code>.env.example</code> to{' '}
              <code>.env</code> and fill in your project config.
            </p>
          )}
          {authError && (
            <p role="alert" className="mt-3 text-xs text-red-700">
              {authError}
            </p>
          )}
        </section>
      </main>
    );
  }

  const handleSubmit = async (values: TaskInput) => {
    if (modal.mode === 'edit') {
      await updateTask(modal.task.id, values);
    } else {
      await addTask(values);
    }
  };

  const handleReorder = async (
    updates: { id: string; status: TaskStatus; order: number }[],
  ) => {
    await Promise.all(
      updates.map((u) => updateTask(u.id, { status: u.status, order: u.order })),
    );
  };

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
        <div>
          <h1 className="text-lg font-semibold text-slate-900">Team Collab</h1>
          <p className="text-xs text-slate-500">Real-time Kanban + AI</p>
        </div>
        <div className="flex items-center gap-3">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-700"
            aria-label={`Signed in as ${user.displayName ?? user.email}`}
            title={user.displayName ?? user.email ?? ''}
          >
            {initials || 'U'}
          </div>
          <button
            type="button"
            onClick={signOut}
            className="rounded-md px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100"
            aria-label="Sign out"
          >
            Sign out
          </button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col gap-4 p-4 lg:flex-row">
        <div className="flex min-h-0 flex-1 flex-col rounded-lg bg-slate-100/60 ring-1 ring-slate-200">
          {tasksLoading && (
            <p className="p-4 text-sm text-slate-500" aria-busy="true">
              Loading tasks…
            </p>
          )}
          {tasksError && (
            <p role="alert" className="m-4 rounded-md bg-red-50 p-3 text-sm text-red-700">
              {tasksError}
            </p>
          )}
          {!tasksLoading && !tasksError && (
            <Board
              tasks={tasks}
              onAddTask={(status) => setModal({ mode: 'add', defaultStatus: status })}
              onEditTask={(task) => setModal({ mode: 'edit', task })}
              onDeleteTask={(id) => deleteTask(id)}
              onReorder={handleReorder}
            />
          )}
        </div>
        <AIPanel tasks={tasks} />
      </div>

      <AddTaskModal
        open={modal.mode !== 'closed'}
        initial={modal.mode === 'edit' ? modal.task : undefined}
        defaultStatus={modal.mode === 'add' ? modal.defaultStatus : undefined}
        onClose={() => setModal({ mode: 'closed' })}
        onSubmit={handleSubmit}
        onDelete={modal.mode === 'edit' ? deleteTask : undefined}
      />
    </div>
  );
}
