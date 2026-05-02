import { Droppable, Draggable } from '@hello-pangea/dnd';
import type { Task, TaskStatus } from '../types';
import { COLUMN_LABELS } from '../types';
import TaskCard from './TaskCard';

interface Props {
  status: TaskStatus;
  tasks: Task[];
  onAddTask: (status: TaskStatus) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
}

export default function Column({
  status,
  tasks,
  onAddTask,
  onEditTask,
  onDeleteTask,
}: Props) {
  const label = COLUMN_LABELS[status];
  return (
    <section
      aria-label={`${label} column`}
      className="flex min-w-0 flex-1 flex-col rounded-lg bg-white shadow-sm ring-1 ring-slate-200"
    >
      <header className="flex items-center justify-between border-b border-slate-200 px-3 py-2">
        <h2 className="text-sm font-semibold text-slate-700">
          {label}
          <span
            className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600"
            aria-label={`${tasks.length} tasks`}
          >
            {tasks.length}
          </span>
        </h2>
        <button
          type="button"
          onClick={() => onAddTask(status)}
          className="rounded-md px-2 py-1 text-xs font-medium text-indigo-600 hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          aria-label={`Add task to ${label}`}
        >
          + Add
        </button>
      </header>
      <Droppable droppableId={status}>
        {(provided, snapshot) => (
          <ul
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex flex-1 flex-col gap-2 p-2 transition-colors ${
              snapshot.isDraggingOver ? 'bg-indigo-50' : ''
            }`}
          >
            {tasks.map((task, index) => (
              <Draggable draggableId={task.id} index={index} key={task.id}>
                {(dragProvided, dragSnapshot) => (
                  <li
                    ref={dragProvided.innerRef}
                    {...dragProvided.draggableProps}
                    className={dragSnapshot.isDragging ? 'opacity-90' : ''}
                  >
                    <TaskCard
                      task={task}
                      onEdit={onEditTask}
                      onDelete={onDeleteTask}
                      dragHandleProps={dragProvided.dragHandleProps as unknown as Record<string, unknown>}
                    />
                  </li>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
            {tasks.length === 0 && (
              <li className="rounded border border-dashed border-slate-200 p-3 text-center text-xs text-slate-400">
                No tasks
              </li>
            )}
          </ul>
        )}
      </Droppable>
    </section>
  );
}
