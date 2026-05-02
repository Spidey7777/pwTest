import { DragDropContext, type DropResult } from '@hello-pangea/dnd';
import type { Task, TaskStatus } from '../types';
import { COLUMN_ORDER } from '../types';
import { groupByStatus, reorderForDrag } from '../lib/taskUtils';
import Column from './Column';

interface Props {
  tasks: Task[];
  onAddTask: (status: TaskStatus) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onReorder: (updates: { id: string; status: TaskStatus; order: number }[]) => void;
}

export default function Board({
  tasks,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onReorder,
}: Props) {
  const grouped = groupByStatus(tasks);

  const handleDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;
    if (!destination) return;
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }
    const updates = reorderForDrag(
      tasks,
      draggableId,
      { status: source.droppableId as TaskStatus, index: source.index },
      { status: destination.droppableId as TaskStatus, index: destination.index },
    );
    onReorder(updates);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <section
        aria-label="Kanban board"
        className="flex min-h-0 flex-1 gap-4 overflow-x-auto p-4"
      >
        {COLUMN_ORDER.map((status) => (
          <Column
            key={status}
            status={status}
            tasks={grouped[status]}
            onAddTask={onAddTask}
            onEditTask={onEditTask}
            onDeleteTask={onDeleteTask}
          />
        ))}
      </section>
    </DragDropContext>
  );
}
