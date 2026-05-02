import { useState } from 'react';
import type { Task } from '../types';
import { summarizeWorkload } from '../lib/gemini';

interface Props {
  tasks: Task[];
}

export default function AIPanel({ tasks }: Props) {
  const [summary, setSummary] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSummarize = async () => {
    setError(null);
    setLoading(true);
    try {
      const text = await summarizeWorkload(tasks);
      setSummary(text);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gemini call failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside
      aria-label="AI workload summary"
      className="flex w-full flex-col gap-3 rounded-lg bg-white p-4 shadow-sm ring-1 ring-slate-200 lg:w-80"
    >
      <header>
        <h2 className="text-sm font-semibold text-slate-900">AI Workload Summary</h2>
        <p className="mt-1 text-xs text-slate-500">
          Powered by Gemini 2.0 Flash. Summarizes the current board state and flags blockers.
        </p>
      </header>
      <button
        type="button"
        onClick={handleSummarize}
        disabled={loading || tasks.length === 0}
        className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        aria-label="Summarize team workload with Gemini"
      >
        {loading ? 'Summarizing…' : '✨ Summarize workload'}
      </button>
      {tasks.length === 0 && (
        <p className="text-xs italic text-slate-400">
          Add some tasks first, then run a summary.
        </p>
      )}
      {error && (
        <p
          role="alert"
          className="rounded-md bg-red-50 px-3 py-2 text-xs text-red-700"
        >
          {error}
        </p>
      )}
      {summary && (
        <section
          aria-live="polite"
          className="whitespace-pre-wrap rounded-md bg-slate-50 p-3 text-xs leading-relaxed text-slate-700"
        >
          {summary}
        </section>
      )}
    </aside>
  );
}
