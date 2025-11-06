"use client";

import React, { useState, useMemo } from 'react';
import { chats as allChats, getChatById } from '@/lib/data';
import { ChatList } from '@/components/chat-list';
import { ChatView } from '@/components/chat-view';
import { Sidebar, SidebarContent, SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { PanelLeft } from 'lucide-react';

export default function Home() {
  const [selectedChatId, setSelectedChatId] = useState<string | null>(allChats[0]?.id || null);

  const selectedChat = useMemo(() => {
    return selectedChatId ? getChatById(selectedChatId) : null;
  }, [selectedChatId]);

  return (
    <SidebarProvider>
      <div className="flex h-screen bg-background text-foreground overflow-hidden">
        <Sidebar collapsible="icon" className="border-r">
          <ChatList
            chats={allChats}
            selectedChatId={selectedChatId}
            onSelectChat={setSelectedChatId}
          />
        </Sidebar>
        <SidebarInset className="bg-background/60 backdrop-blur-sm">
           <div className="flex flex-col h-full">
            <div className="p-2 md:hidden">
              <SidebarTrigger asChild>
                <Button variant="ghost" size="icon">
                  <PanelLeft />
                </Button>
              </SidebarTrigger>
            </div>
            {selectedChat ? (
              <ChatView key={selectedChatId} chat={selectedChat} />
            ) : (
              <div className="flex h-full items-center justify-center bg-background/50">
                <div className="text-center">
                  <h2 className="text-2xl font-bold font-headline">Welcome to NeerLink</h2>
                  <p className="text-muted-foreground">Select a chat to start messaging</p>
                </div>
              </div>
            )}
           </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
