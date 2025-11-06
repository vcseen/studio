"use client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Paperclip, Mic, SendHorizontal } from "lucide-react";

export function ChatInput() {
  const handleInput = (e: React.FormEvent<HTMLTextAreaElement>) => {
    const target = e.target as HTMLTextAreaElement;
    target.style.height = 'auto';
    const newHeight = Math.min(target.scrollHeight, 128); // max-height ~128px
    target.style.height = `${newHeight}px`;
  };

  return (
    <div className="p-4 border-t bg-background/80 backdrop-blur-sm">
      <form className="flex items-end gap-2">
        <Button variant="ghost" size="icon" type="button" className="shrink-0">
          <Paperclip className="h-5 w-5" />
          <span className="sr-only">Attach file</span>
        </Button>
        <Textarea
          placeholder="Type a message..."
          className="flex-1 resize-none bg-input max-h-32"
          rows={1}
          onInput={handleInput}
        />
        <Button variant="ghost" size="icon" type="button" className="shrink-0">
          <Mic className="h-5 w-5" />
          <span className="sr-only">Record voice message</span>
        </Button>
        <Button type="submit" size="icon" className="bg-secondary text-primary-foreground hover:bg-secondary/90 shrink-0">
          <SendHorizontal className="h-5 w-5" />
          <span className="sr-only">Send message</span>
        </Button>
      </form>
    </div>
  );
}
