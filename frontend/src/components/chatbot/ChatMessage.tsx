
import { Bot, User } from "lucide-react";

export interface ChatMessageType {
  role: "user" | "assistant";
  content: string;
}

interface ChatMessageProps {
  message: ChatMessageType;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div className={`dz-chat-message ${isUser ? "user" : "assistant"}`}>
      {!isUser && (
        <div className="dz-chat-avatar">
          <Bot size={18} />
        </div>
      )}

      <div className="dz-chat-message-content">
        {message.content}
      </div>

      {isUser && (
        <div className="dz-chat-avatar user-avatar">
          <User size={18} />
        </div>
      )}
    </div>
  );
}
