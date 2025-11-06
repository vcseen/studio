export type User = {
  id: string;
  name: string;
  avatar: string;
  isOnline: boolean;
};

export type Message = {
  id: string;
  sender: User;
  content: string;
  timestamp: string;
  type: 'text' | 'image' | 'video' | 'file' | 'voice';
};

export type Chat = {
  id: string;
  type: 'direct' | 'group';
  name?: string;
  users: User[];
  messages: Message[];
  unreadCount?: number;
};
