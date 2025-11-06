import type { Chat } from "@/lib/types";
import { ChatHeader } from "./chat-header";
import { ChatMessages } from "./chat-messages";
import { ChatInput } from "./chat-input";

interface ChatViewProps {
  chat: Chat;
}

export function ChatView({ chat }: ChatViewProps) {
  const currentUserId = "user1";
  const participant = chat.users.find(u => u.id !== currentUserId);
  const chatName = chat.type === 'group' ? chat.name : participant?.name;
  const avatarUrl = chat.type === 'group' ? `https://picsum.photos/seed/${chat.id}/200` : participant?.avatar;
  
  const isOnline = chat.type === 'direct' ? !!participant?.isOnline : chat.users.some(u => u.isOnline);
  const onlineStatus = chat.type === 'direct' 
    ? (participant?.isOnline ? 'Online' : 'Offline') 
    : `${chat.users.filter(u => u.isOnline).length} / ${chat.users.length} online`;

  return (
    <div className="flex flex-col h-full bg-background/50">
      <ChatHeader
        chatName={chatName || 'Chat'}
        avatarUrl={avatarUrl || ''}
        onlineStatus={onlineStatus}
        isOnline={isOnline}
      />
      <ChatMessages messages={chat.messages} currentUserId={currentUserId} />
      <ChatInput />
    </div>
  );
}
