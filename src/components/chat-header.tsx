import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Lock, MoreVertical, Phone, Video, Wifi } from "lucide-react";

interface ChatHeaderProps {
  chatName: string;
  avatarUrl: string;
  onlineStatus: string;
  isOnline: boolean;
}

export function ChatHeader({ chatName, avatarUrl, onlineStatus, isOnline }: ChatHeaderProps) {
  return (
    <header className="flex items-center p-3 sm:p-4 border-b bg-background/80 backdrop-blur-sm sticky top-0 z-10">
      <div className="flex items-center gap-3 sm:gap-4">
        <Avatar className="h-10 w-10 border-2 border-background">
          <AvatarImage src={avatarUrl} alt={chatName} />
          <AvatarFallback>{chatName.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div>
          <h2 className="text-lg font-bold font-headline">{chatName}</h2>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {isOnline && <span className="h-2 w-2 rounded-full bg-accent animate-pulse"></span>}
            <span>{onlineStatus}</span>
          </div>
        </div>
      </div>
      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <div className="flex items-center gap-1 text-sm text-accent mr-2">
          <Lock className="h-4 w-4" />
          <span className="hidden md:inline">Encrypted</span>
        </div>
        <Button variant="ghost" size="icon" className="h-9 w-9 hidden sm:flex">
            <Phone className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" className="h-9 w-9 hidden sm:flex">
            <Video className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" className="h-9 w-9">
            <MoreVertical className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
}
