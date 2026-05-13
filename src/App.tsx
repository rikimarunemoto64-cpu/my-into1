import React, { useState } from 'react';
import { Board } from './components/Board';
import { Kanban, UserPlus } from 'lucide-react';
import { UserModal } from './components/UserModal';
import { mockUsers } from './data/mockData';
import { User } from './types';

function App() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);

  const handleAddUser = (name: string) => {
    // 最初の1〜2文字を取得してイニシャルを生成
    const initials = name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();

    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      initials: initials || name.substring(0, 1).toUpperCase(),
    };

    setUsers([...users, newUser]);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <header className="bg-white border-b shadow-sm p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-600 rounded-md">
            <Kanban className="text-white w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold text-gray-800">Scrum Board</h1>
        </div>
        <button
          onClick={() => setIsUserModalOpen(true)}
          className="flex items-center gap-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md text-sm font-medium transition-colors"
        >
          <UserPlus className="w-4 h-4" />
          ＋ メンバー追加
        </button>
      </header>
      <main className="flex-1 flex overflow-hidden bg-white">
        <div className="w-16 border-r bg-gray-50 flex flex-col items-center py-4 text-gray-500 hidden sm:flex">
          {/* Sidebar mock */}
          <div className="p-3 bg-blue-100/50 rounded-md mb-4 cursor-pointer">
            <Kanban className="w-5 h-5 text-blue-600" />
          </div>
        </div>
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="p-8 pb-0">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">My Project</h2>
            <p className="text-sm text-gray-500 mb-6">ドラッグ＆ドロップでタスクを管理できます。</p>
          </div>
          <div className="flex-1 overflow-auto px-8 pb-8">
             <Board users={users} />
          </div>
        </div>
      </main>

      <UserModal
        isOpen={isUserModalOpen}
        onClose={() => setIsUserModalOpen(false)}
        onSave={handleAddUser}
      />
    </div>
  );
}

export default App;
