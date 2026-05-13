import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Task, User } from '../types';
import { ChevronsUp, ArrowUp, Equal, ArrowDown, ChevronsDown } from 'lucide-react';

interface Props {
  task: Task;
  users: User[];
  onClick?: () => void;
}

export const PriorityIconComponent = ({ priority }: { priority?: Task['priority'] }) => {
  if (!priority) return null;

  switch (priority) {
    case 'Highest':
      return <ChevronsUp className="w-4 h-4 text-red-600" title="Priority: Highest" />;
    case 'High':
      return <ArrowUp className="w-4 h-4 text-red-500" title="Priority: High" />;
    case 'Medium':
      return <Equal className="w-4 h-4 text-orange-500" title="Priority: Medium" />;
    case 'Low':
      return <ArrowDown className="w-4 h-4 text-blue-500" title="Priority: Low" />;
    case 'Lowest':
      return <ChevronsDown className="w-4 h-4 text-blue-600" title="Priority: Lowest" />;
    default:
      return null;
  }
};

export const TaskCard: React.FC<Props> = ({ task, users, onClick }) => {
  const { setNodeRef, attributes, listeners, transform, transition, isDragging } = useSortable({
    id: task.id,
    data: {
      type: 'Task',
      task,
    },
  });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  const assignee = users.find((u) => u.id === task.assigneeId);

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="bg-white rounded-lg border-2 border-blue-500 border-dashed opacity-50 p-3 min-h-[90px] mb-2 flex items-center justify-center cursor-grabbing"
      />
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={onClick}
      className="bg-white p-3 rounded-lg shadow-[0_1px_3px_rgba(0,0,0,0.12)] mb-2 cursor-pointer hover:bg-gray-50 flex flex-col gap-3 transition-colors border border-transparent hover:border-blue-300"
    >
      <div className="text-[14px] text-gray-800 font-medium leading-snug break-words">
        {task.content}
      </div>
      
      <div className="flex items-center justify-between mt-auto pt-1">
        <div className="flex items-center gap-1.5">
           <PriorityIconComponent priority={task.priority} />
           <span className="text-[12px] font-semibold text-gray-500 hover:text-blue-600 hover:underline">
             {task.ticketId || `SCRUM-${task.id}`}
           </span>
        </div>
        {assignee && (
          <div className="flex justify-end">
            {assignee.avatarUrl ? (
              <img
                src={assignee.avatarUrl}
                alt={assignee.name}
                title={assignee.name}
                className="w-6 h-6 rounded-full border border-gray-200 object-cover"
              />
            ) : (
              <div
                title={assignee.name}
                className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[10px] font-bold border border-blue-200"
              >
                {assignee.initials}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
