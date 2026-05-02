import type { Task } from '../types';
import { formatTasksForPrompt } from './taskUtils';

const ENDPOINT =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

async function callGemini(prompt: string): Promise<string> {
  const key = import.meta.env.VITE_GEMINI_API_KEY;
  if (!key) {
    throw new Error('VITE_GEMINI_API_KEY is not set.');
  }
  const res = await fetch(`${ENDPOINT}?key=${encodeURIComponent(key)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`Gemini ${res.status}: ${body || res.statusText}`);
  }
  const data = (await res.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Gemini returned no text.');
  return text.trim();
}

export function buildWorkloadPrompt(tasks: Task[]): string {
  return [
    "Here are the team's current tasks:",
    formatTasksForPrompt(tasks),
    '',
    'Summarize the workload in 3-5 sentences. Identify blockers or overloaded members,',
    'and suggest 2-3 concrete next priorities. Be terse and actionable.',
  ].join('\n');
}

export function buildDescriptionPrompt(title: string): string {
  return [
    `Write a concise 1-2 sentence task description for a kanban card titled: "${title}".`,
    'Focus on what "done" looks like. No fluff, no marketing language.',
  ].join('\n');
}

export async function summarizeWorkload(tasks: Task[]): Promise<string> {
  return callGemini(buildWorkloadPrompt(tasks));
}

export async function suggestDescription(title: string): Promise<string> {
  return callGemini(buildDescriptionPrompt(title));
}
