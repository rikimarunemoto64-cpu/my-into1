import React, { useState, useEffect, useRef } from 'react';
import { User, Task, Column } from '../types';
import { ChevronsUp, ArrowUp, Equal, ArrowDown, ChevronsDown } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Task) => void;
  task: Task | null;
  users: User[];
  columns: Column[];
}

const PRIORITIES = [
  { value: 'Highest', label: 'Highest', icon: ChevronsUp, color: 'text-red-600' },
  { value: 'High', label: 'High', icon: ArrowUp, color: 'text-red-500' },
  { value: 'Medium', label: 'Medium', icon: Equal, color: 'text-orange-500' },
  { value: 'Low', label: 'Low', icon: ArrowDown, color: 'text-blue-500' },
  { value: 'Lowest', label: 'Lowest', icon: ChevronsDown, color: 'text-blue-600' },
] as const;

export const TaskDetailModal: React.FC<Props> = ({ isOpen, onClose, onSave, task, users, columns }) => {
  const [content, setContent] = useState('');
  const [description, setDescription] = useState('');
  const [assigneeId, setAssigneeId] = useState<string>('');
  const [priority, setPriority] = useState<Task['priority']>('Medium');
  const [columnId, setColumnId] = useState<string | number>('');
  
  const [isPriorityOpen, setIsPriorityOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (task) {
      setContent(task.content);
      setDescription(task.description || '');
      setAssigneeId(task.assigneeId ? String(task.assigneeId) : '');
      setPriority(task.priority || 'Medium');
      setColumnId(task.columnId);
    }
  }, [task]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsPriorityOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!isOpen || !task) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    
    onSave({
      ...task,
      content,
      description,
      assigneeId: assigneeId ? assigneeId : undefined,
      priority,
      columnId,
    });
    
    onClose();
  };

  const selectedPriority = PRIORITIES.find(p => p.value === priority);
  const PriorityIcon = selectedPriority?.icon;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl flex flex-col max-h-[90vh]">
        <div className="flex justify-between items-center p-6 pb-4 border-b">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-500">{task.ticketId || `SCRUM-${task.id}`}</span>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          <div>
            <input
              type="text"
              required
              className="w-full text-2xl font-bold border-none focus:ring-0 p-0 placeholder-gray-300"
              placeholder="タスク名"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>

          <div className="flex flex-col md:flex-row gap-8">
            {/* Left side: Description */}
            <div className="flex-1">
              <label className="block text-sm font-bold text-gray-700 mb-2">説明</label>
              <textarea
                className="w-full border border-gray-300 rounded-md p-3 focus:ring-blue-500 focus:border-blue-500 min-h-[150px] resize-y text-sm"
                placeholder="タスクの詳細を入力してください..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            {/* Right side: Properties */}
            <div className="w-full md:w-64 flex flex-col gap-5">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">ステータス</label>
                <select
                  className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-blue-500 focus:border-blue-500 bg-gray-50 font-medium"
                  value={columnId}
                  onChange={(e) => setColumnId(e.target.value)}
                >
                  {columns.map((col) => (
                    <option key={col.id} value={col.id}>{col.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">担当者</label>
                <select
                  className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-blue-500 focus:border-blue-500 bg-white"
                  value={assigneeId}
                  onChange={(e) => setAssigneeId(e.target.value)}
                >
                  <option value="">未割り当て</option>
                  {users.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="relative" ref={dropdownRef}>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">優先度</label>
                <button
                  type="button"
                  className="w-full bg-white border border-gray-300 rounded-md p-2 text-left flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  onClick={() => setIsPriorityOpen(!isPriorityOpen)}
                >
                  {PriorityIcon && <PriorityIcon className={`w-4 h-4 ${selectedPriority.color}`} />}
                  <span className="flex-1">{selectedPriority?.label}</span>
                </button>
                
                {isPriorityOpen && (
                  <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-200 rounded-md shadow-lg z-10 overflow-hidden">
                    {PRIORITIES.map((p) => (
                      <button
                        key={p.value}
                        type="button"
                        className="w-full text-left px-3 py-2 hover:bg-gray-100 flex items-center gap-2 text-sm"
                        onClick={() => {
                          setPriority(p.value as Task['priority']);
                          setIsPriorityOpen(false);
                        }}
                      >
                        <p.icon className={`w-4 h-4 ${p.color}`} />
                        {p.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-auto pt-6 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-md text-gray-600 hover:bg-gray-100 font-medium text-sm transition-colors"
            >
              キャンセル
            </button>
            <button
              type="submit"
              disabled={!content.trim()}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 font-medium text-sm transition-colors shadow-sm"
            >
              保存
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
