import React, { useMemo } from 'react';
import { Column as ColumnType, Task, User } from '../types';
import { SortableContext, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { TaskCard } from './TaskCard';
import { Plus } from 'lucide-react';

interface Props {
  column: ColumnType;
  tasks: Task[];
  users: User[];
  onAddTask?: () => void;
  onTaskClick?: (task: Task) => void;
}

export const Column: React.FC<Props> = ({ column, tasks, users, onAddTask, onTaskClick }) => {
  const taskIds = useMemo(() => tasks.map((t) => t.id), [tasks]);

  const { setNodeRef, attributes, listeners, transform, transition, isDragging } = useSortable({
    id: column.id,
    data: {
      type: 'Column',
      column,
    },
  });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="bg-gray-200 opacity-40 border-2 border-blue-500 w-[300px] h-[500px] max-h-[500px] rounded-md flex flex-col shrink-0"
      ></div>
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-gray-200/50 w-[300px] h-[500px] max-h-[500px] rounded-md flex flex-col shrink-0"
    >
      <div
        {...attributes}
        {...listeners}
        className="bg-gray-100 text-md h-[50px] cursor-grab rounded-t-md p-3 font-bold flex items-center justify-between"
      >
        <div className="flex gap-2 items-center">
          <div className="flex justify-center items-center bg-white border border-gray-300 w-6 h-6 text-xs rounded-full">
            {tasks.length}
          </div>
          <span className="text-gray-700 uppercase text-sm">{column.title}</span>
        </div>
      </div>
      <div className="flex flex-col flex-grow p-2 overflow-y-auto">
        <SortableContext items={taskIds}>
          {tasks.map((task) => (
            <TaskCard 
              key={task.id} 
              task={task} 
              users={users} 
              onClick={() => onTaskClick?.(task)}
            />
          ))}
        </SortableContext>
        
        {column.id === 'todo' && onAddTask && (
          <button
            onClick={onAddTask}
            className="flex items-center gap-2 mt-2 p-2 w-full rounded-md hover:bg-gray-200 text-gray-600 transition-colors text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            ＋ 作成
          </button>
        )}
      </div>
    </div>
  );
};
