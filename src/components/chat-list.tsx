import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, useSidebar } from "@/components/ui/sidebar";
import type { Chat } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Plus, Search, Wifi, MessageSquare } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

interface ChatListProps {
  chats: Chat[];
  selectedChatId: string | null;
  onSelectChat: (id: string) => void;
}

const Logo = () => (
  <div className="flex items-center gap-2">
    <div className="relative">
      <MessageSquare className="h-8 w-8 text-secondary" />
      <Wifi className="h-4 w-4 text-accent absolute -bottom-1 -right-1" />
    </div>
    <div className="flex items-baseline gap-2">
      <h1 className="text-xl font-headline font-bold text-foreground">NeerLink</h1>
      <h2 className="text-lg font-headline font-semibold text-secondary/80">نير لينك</h2>
    </div>
  </div>
);

export function ChatList({ chats, selectedChatId, onSelectChat }: ChatListProps) {
  const currentUserId = "user1";
  const { setOpenMobile } = useSidebar();

  const handleSelectChat = (id: string) => {
    onSelectChat(id);
    setOpenMobile(false);
  }

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <SidebarHeader className="p-4">
        <div className="flex items-center justify-between group-data-[collapsible=icon]:justify-center">
            <div className="group-data-[collapsible=icon]:hidden">
                <Logo />
            </div>
          <Button variant="ghost" size="icon" className="group-data-[collapsible=icon]:hidden">
            <Plus className="h-5 w-5" />
            <span className="sr-only">New Chat</span>
          </Button>
        </div>
        <div className="relative group-data-[collapsible=icon]:hidden mt-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search chats..." className="pl-9 bg-input" />
        </div>
      </SidebarHeader>
      
      <SidebarMenu className="flex-1 p-2 gap-1 overflow-y-auto">
        {chats.map((chat) => {
          const participant = chat.users.find(u => u.id !== currentUserId);
          const chatName = chat.type === 'group' ? chat.name : participant?.name;
          const avatarUrl = chat.type === 'group' ? `https://picsum.photos/seed/${chat.id}/200` : participant?.avatar;
          const lastMessage = chat.messages[chat.messages.length - 1];

          return (
            <SidebarMenuItem key={chat.id} onClick={() => handleSelectChat(chat.id)} title={chatName || ''}>
              <SidebarMenuButton tooltip={chatName} isActive={selectedChatId === chat.id} className="h-auto p-2 justify-start gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={avatarUrl} alt={chatName} />
                  <AvatarFallback>{chatName?.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="flex-1 text-left overflow-hidden group-data-[collapsible=icon]:hidden">
                  <p className="font-semibold truncate">{chatName}</p>
                  <p className="text-sm text-muted-foreground truncate">{lastMessage?.content}</p>
                </div>
                {lastMessage && (
                  <div className="text-xs text-muted-foreground self-start group-data-[collapsible=icon]:hidden">
                    {new Date(lastMessage.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
                  </div>
                )}
              </SidebarMenuButton>
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    </div>
  );
}
