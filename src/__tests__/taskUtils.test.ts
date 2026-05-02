import { describe, it, expect } from 'vitest';
import {
  groupByStatus,
  sortByPriority,
  reorderForDrag,
  formatTasksForPrompt,
} from '../lib/taskUtils';
import type { Task } from '../types';

const t = (over: Partial<Task>): Task => ({
  id: 'x',
  title: 'x',
  description: '',
  status: 'todo',
  priority: 'medium',
  assignee: '',
  createdAt: 0,
  order: 0,
  createdBy: 'u',
  ...over,
});

describe('groupByStatus', () => {
  it('buckets tasks by status and sorts by order', () => {
    const tasks = [
      t({ id: 'a', status: 'todo', order: 2 }),
      t({ id: 'b', status: 'done', order: 1 }),
      t({ id: 'c', status: 'todo', order: 1 }),
      t({ id: 'd', status: 'in-progress', order: 3 }),
    ];
    const g = groupByStatus(tasks);
    expect(g.todo.map((x) => x.id)).toEqual(['c', 'a']);
    expect(g['in-progress'].map((x) => x.id)).toEqual(['d']);
    expect(g.done.map((x) => x.id)).toEqual(['b']);
  });
});

describe('sortByPriority', () => {
  it('sorts high → medium → low, then by order', () => {
    const tasks = [
      t({ id: 'a', priority: 'low', order: 1 }),
      t({ id: 'b', priority: 'high', order: 5 }),
      t({ id: 'c', priority: 'medium', order: 2 }),
      t({ id: 'd', priority: 'high', order: 1 }),
    ];
    expect(sortByPriority(tasks).map((x) => x.id)).toEqual(['d', 'b', 'c', 'a']);
  });
});

describe('reorderForDrag', () => {
  it('reorders within the same column', () => {
    const tasks = [
      t({ id: 'a', status: 'todo', order: 1 }),
      t({ id: 'b', status: 'todo', order: 2 }),
      t({ id: 'c', status: 'todo', order: 3 }),
    ];
    const updates = reorderForDrag(
      tasks,
      'c',
      { status: 'todo', index: 2 },
      { status: 'todo', index: 0 },
    );
    expect(updates).toEqual([
      { id: 'c', status: 'todo', order: 1 },
      { id: 'a', status: 'todo', order: 2 },
      { id: 'b', status: 'todo', order: 3 },
    ]);
  });

  it('moves a task across columns and reindexes both', () => {
    const tasks = [
      t({ id: 'a', status: 'todo', order: 1 }),
      t({ id: 'b', status: 'todo', order: 2 }),
      t({ id: 'c', status: 'in-progress', order: 1 }),
    ];
    const updates = reorderForDrag(
      tasks,
      'a',
      { status: 'todo', index: 0 },
      { status: 'in-progress', index: 0 },
    );
    expect(updates).toContainEqual({ id: 'b', status: 'todo', order: 1 });
    expect(updates).toContainEqual({ id: 'a', status: 'in-progress', order: 1 });
    expect(updates).toContainEqual({ id: 'c', status: 'in-progress', order: 2 });
  });
});

describe('formatTasksForPrompt', () => {
  it('formats tasks with title, status, assignee, priority', () => {
    const tasks = [
      t({ id: 'a', title: 'Ship MVP', status: 'in-progress', assignee: 'Sam', priority: 'high' }),
    ];
    const out = formatTasksForPrompt(tasks);
    expect(out).toContain('Ship MVP');
    expect(out).toContain('in-progress');
    expect(out).toContain('Sam');
    expect(out).toContain('high');
  });

  it('handles empty list', () => {
    expect(formatTasksForPrompt([])).toBe('(no tasks)');
  });
});
