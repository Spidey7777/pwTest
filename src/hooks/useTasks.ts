import { useEffect, useState, useCallback } from 'react';
import {
  collection,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import type { Task, TaskInput, TaskStatus } from '../types';

const TASKS = 'tasks';

export function useTasks(uid: string | undefined) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!db) {
      setLoading(false);
      return;
    }
    const q = query(collection(db, TASKS), orderBy('order', 'asc'));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const next: Task[] = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<Task, 'id'>),
        }));
        setTasks(next);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );
    return unsub;
  }, []);

  const nextOrder = useCallback(
    (status: TaskStatus) => {
      const inCol = tasks.filter((t) => t.status === status);
      if (inCol.length === 0) return 1;
      return Math.max(...inCol.map((t) => t.order)) + 1;
    },
    [tasks],
  );

  const addTask = useCallback(
    async (input: TaskInput) => {
      if (!db || !uid) return;
      await addDoc(collection(db, TASKS), {
        ...input,
        createdAt: Date.now(),
        order: nextOrder(input.status),
        createdBy: uid,
      });
    },
    [uid, nextOrder],
  );

  const updateTask = useCallback(
    async (id: string, partial: Partial<Task>) => {
      if (!db) return;
      await updateDoc(doc(db, TASKS, id), partial);
    },
    [],
  );

  const deleteTask = useCallback(async (id: string) => {
    if (!db) return;
    await deleteDoc(doc(db, TASKS, id));
  }, []);

  const moveTask = useCallback(
    async (id: string, status: TaskStatus, order: number) => {
      if (!db) return;
      await updateDoc(doc(db, TASKS, id), { status, order });
    },
    [],
  );

  return {
    tasks,
    loading,
    error,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
  };
}
