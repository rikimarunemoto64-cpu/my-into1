import { Column, Task, User } from '../types';

export const mockUsers: User[] = [
  { id: 'u1', name: 'Yamada Taro', initials: 'YT' },
  { id: 'u2', name: 'Suzuki Hanako', initials: 'SH', avatarUrl: 'https://i.pravatar.cc/150?u=u2' },
  { id: 'u3', name: 'Sato Jiro', initials: 'SJ' },
];

export const initialColumns: Column[] = [
  { id: 'todo', title: 'TO DO' },
  { id: 'in-progress', title: '進行中' },
  { id: 'in-review', title: 'レビュー中' },
  { id: 'done', title: '完了' },
];

export const initialTasks: Task[] = [
  { id: '1', columnId: 'todo', ticketId: 'SCRUM-1', content: 'ユーザー認証機能の要件定義', description: 'OIDCを用いたSSOの実装を検討する。', assigneeId: 'u1', priority: 'Highest' },
  { id: '2', columnId: 'todo', ticketId: 'SCRUM-2', content: 'DBスキーマの設計', assigneeId: 'u2', priority: 'High' },
  { id: '3', columnId: 'in-progress', ticketId: 'SCRUM-3', content: 'カンバンボードのUI実装', description: 'Tailwind CSSを使用してコンポーネントを作成。', assigneeId: 'u3', priority: 'Medium' },
  { id: '4', columnId: 'in-progress', ticketId: 'SCRUM-4', content: 'ドラッグ＆ドロップ機能の追加', assigneeId: 'u1', priority: 'High' },
  { id: '5', columnId: 'in-review', ticketId: 'SCRUM-5', content: 'ヘッダーデザインの修正', assigneeId: 'u2', priority: 'Low' },
  { id: '6', columnId: 'done', ticketId: 'SCRUM-6', content: 'プロジェクトのセットアップ', description: 'Vite、React、TypeScriptの初期構築が完了。', assigneeId: 'u3', priority: 'Lowest' },
];
