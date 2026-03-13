"use client";

import { Message } from "@/lib/types";

interface ChatMessageProps {
  message: Message;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex gap-3 animate-fade-in ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-accent-dim/30 flex items-center justify-center shrink-0 mt-1">
          <span className="text-accent text-xs font-bold">H</span>
        </div>
      )}

      <div
        className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? "bg-user-bubble text-foreground rounded-br-md"
            : "bg-agent-bubble border border-border text-foreground rounded-bl-md"
        }`}
      >
        <div className="whitespace-pre-wrap break-words">{message.content}</div>
        <div
          className={`text-xs mt-2 ${isUser ? "text-indigo-300/50" : "text-muted"}`}
        >
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      </div>

      {isUser && (
        <div className="w-8 h-8 rounded-full bg-indigo-600/30 flex items-center justify-center shrink-0 mt-1">
          <span className="text-indigo-300 text-xs font-bold">U</span>
        </div>
      )}
    </div>
  );
}
