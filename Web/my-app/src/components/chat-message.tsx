import { cn } from "@/lib/utils";

interface ChatMessageProps {
  content: string;
  username: string;
  timestamp: string;
  isCurrentUser: boolean;
}

export function ChatMessage({ content, username, timestamp, isCurrentUser }: ChatMessageProps) {

  return (
    <div className={cn(
      "flex gap-3 p-4 group hover:bg-secondary/30 transition-colors",
      isCurrentUser ? "flex-row-reverse" : ""
    )}>
      {/* Avatar */}
      <div className={cn(
        "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium",
        isCurrentUser 
          ? "bg-chat-bubble-user text-chat-bubble-user-foreground" 
          : "bg-chat-bubble-assistant text-chat-bubble-assistant-foreground border border-border"
      )}>
        {username === 'System' ? (
          <div className="w-2 h-2 bg-current rounded-full" />
        ) : (
          username.charAt(0).toUpperCase()
        )}
      </div>

      {/* Message Content */}
      <div className={cn(
        "flex-1 space-y-1",
        isCurrentUser ? "text-right" : ""
      )}>
        {/* Username label for other users */}
        {!isCurrentUser && username !== 'System' && (
          <p className="text-xs font-medium text-muted-foreground px-1">
            {username}
          </p>
        )}
        
        <div className={cn(
          "inline-block max-w-[80%] p-3 rounded-2xl",
          isCurrentUser 
            ? "bg-chat-bubble-user text-chat-bubble-user-foreground rounded-br-md ml-auto" 
            : username === 'System'
              ? "bg-muted text-muted-foreground border border-border rounded-lg"
              : "bg-chat-bubble-assistant text-chat-bubble-assistant-foreground border border-border rounded-bl-md"
        )}>
          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {content}
          </p>
        </div>
        <p className={cn(
          "text-xs text-muted-foreground px-1",
          isCurrentUser ? "text-right" : ""
        )}>
          {timestamp}
        </p>
      </div>
    </div>
  );
}