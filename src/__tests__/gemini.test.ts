import { describe, it, expect } from 'vitest';
import { buildWorkloadPrompt, buildDescriptionPrompt } from '../lib/gemini';
import type { Task } from '../types';

const t = (over: Partial<Task>): Task => ({
  id: 'x',
  title: 'Refactor auth',
  description: '',
  status: 'todo',
  priority: 'high',
  assignee: 'Alex',
  createdAt: 0,
  order: 1,
  createdBy: 'u',
  ...over,
});

describe('buildWorkloadPrompt', () => {
  it('includes title, status, assignee, and priority for each task', () => {
    const prompt = buildWorkloadPrompt([t({}), t({ id: 'y', title: 'Write docs', priority: 'low' })]);
    expect(prompt).toContain('Refactor auth');
    expect(prompt).toContain('Alex');
    expect(prompt).toContain('high');
    expect(prompt).toContain('Write docs');
    expect(prompt).toContain('low');
    expect(prompt).toMatch(/Summarize the workload/i);
  });
});

describe('buildDescriptionPrompt', () => {
  it('embeds the title in quotes', () => {
    expect(buildDescriptionPrompt('Ship MVP')).toContain('"Ship MVP"');
  });
});
