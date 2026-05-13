import React, { useState, useRef, useEffect } from 'react';
import { User, Id, Task } from '../types';
import { ChevronsUp, ArrowUp, Equal, ArrowDown, ChevronsDown } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (taskData: { content: string; description: string; assigneeId: Id | undefined; priority: Task['priority'] }) => void;
  users: User[];
}

const PRIORITIES = [
  { value: 'Highest', label: 'Highest', icon: ChevronsUp, color: 'text-red-600' },
  { value: 'High', label: 'High', icon: ArrowUp, color: 'text-red-500' },
  { value: 'Medium', label: 'Medium', icon: Equal, color: 'text-orange-500' },
  { value: 'Low', label: 'Low', icon: ArrowDown, color: 'text-blue-500' },
  { value: 'Lowest', label: 'Lowest', icon: ChevronsDown, color: 'text-blue-600' },
] as const;

export const TaskModal: React.FC<Props> = ({ isOpen, onClose, onSave, users }) => {
  const [content, setContent] = useState('');
  const [description, setDescription] = useState('');
  const [assigneeId, setAssigneeId] = useState<string>('');
  const [priority, setPriority] = useState<Task['priority']>('Medium');
  const [isPriorityOpen, setIsPriorityOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsPriorityOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    
    onSave({
      content,
      description,
      assigneeId: assigneeId ? assigneeId : undefined,
      priority,
    });
    
    // Reset form
    setContent('');
    setDescription('');
    setAssigneeId('');
    setPriority('Medium');
    onClose();
  };

  const selectedPriority = PRIORITIES.find(p => p.value === priority);
  const PriorityIcon = selectedPriority?.icon;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
        <h2 className="text-xl font-bold mb-4 text-gray-800">新しいタスクを作成</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              タスク名 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="タスクを入力"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">説明</label>
            <textarea
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="タスクの詳細を入力"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="flex gap-4 mb-6">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">担当者</label>
              <select
                className="w-full border border-gray-300 rounded-md p-2 focus:ring-blue-500 focus:border-blue-500"
                value={assigneeId}
                onChange={(e) => setAssigneeId(e.target.value)}
              >
                <option value="">担当者を選択</option>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex-1 relative" ref={dropdownRef}>
              <label className="block text-sm font-medium text-gray-700 mb-1">優先度</label>
              <button
                type="button"
                className="w-full bg-white border border-gray-300 rounded-md p-2 text-left flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            >
              キャンセル
            </button>
            <button
              type="submit"
              disabled={!content.trim()}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              保存
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
