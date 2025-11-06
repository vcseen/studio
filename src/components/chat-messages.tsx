"use client";

import React, { useRef, useEffect } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Message } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

interface ChatMessagesProps {
  messages: Message[];
  currentUserId: string;
}

export function ChatMessages({ messages, currentUserId }: ChatMessagesProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
      });
    }
  }, [messages]);

  return (
    <ScrollArea className="flex-1" viewportRef={scrollAreaRef}>
      <div className="p-4 md:p-6 space-y-4">
        {messages.map((message, index) => {
          const isCurrentUser = message.sender.id === currentUserId;
          const showAvatar = index === messages.length - 1 || messages[index + 1].sender.id !== message.sender.id;

          return (
            <div
              key={message.id}
              className={cn(
                "flex items-end gap-3",
                isCurrentUser ? "justify-end" : "justify-start"
              )}
            >
              {!isCurrentUser && (
                <Avatar className={cn("h-8 w-8", showAvatar ? "visible" : "invisible")}>
                  <AvatarImage src={message.sender.avatar} />
                  <AvatarFallback>{message.sender.name.charAt(0)}</AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  "max-w-xs md:max-w-md lg:max-w-xl rounded-lg px-3 py-2",
                  isCurrentUser
                    ? "bg-secondary/90 text-primary-foreground rounded-br-none"
                    : "bg-card/70 backdrop-blur-md rounded-bl-none"
                )}
              >
                {!isCurrentUser && showAvatar && (
                    <p className="text-xs font-bold text-secondary mb-1">{message.sender.name}</p>
                )}
                <p className="text-sm text-white">{message.content}</p>
                <p className="text-xs text-white/60 text-right mt-1">
                  {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </ScrollArea>
  );
}
