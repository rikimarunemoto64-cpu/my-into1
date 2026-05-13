export type Id = string | number;

export type User = {
  id: Id;
  name: string;
  avatarUrl?: string;
  initials: string;
};

export type Column = {
  id: Id;
  title: string;
};

export type Task = {
  id: Id;
  columnId: Id;
  ticketId?: string;
  content: string;
  description?: string;
  assigneeId?: Id;
  priority?: 'Highest' | 'High' | 'Medium' | 'Low' | 'Lowest';
};
