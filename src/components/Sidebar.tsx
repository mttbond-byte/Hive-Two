"use client";

import { useRouter } from "next/navigation";
import { Conversation } from "@/lib/types";
import { deleteConversation } from "@/lib/conversations";
import { v4 as uuidv4 } from "uuid";

interface SidebarProps {
  conversations: Conversation[];
  activeConversationId: string | null;
  isOpen: boolean;
  onClose: () => void;
  onConversationsChange: () => void;
}

export default function Sidebar({
  conversations,
  activeConversationId,
  isOpen,
  onClose,
  onConversationsChange,
}: SidebarProps) {
  const router = useRouter();

  function handleNewChat() {
    const id = uuidv4();
    router.push(`/agent?conversationId=${id}`);
    onClose();
  }

  function handleSelectConversation(id: string) {
    router.push(`/agent?conversationId=${id}`);
    onClose();
  }

  function handleDelete(e: React.MouseEvent, id: string) {
    e.stopPropagation();
    deleteConversation(id);
    onConversationsChange();
    if (id === activeConversationId) {
      handleNewChat();
    }
  }

  function formatDate(ts: number): string {
    const date = new Date(ts);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (days === 0) return "Today";
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days} days ago`;
    return date.toLocaleDateString();
  }

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-72 bg-surface border-r border-border
          transform transition-transform duration-200 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:relative md:translate-x-0 md:z-auto
          flex flex-col`}
      >
        {/* Header */}
        <div className="p-4 border-b border-border">
          <button
            onClick={handleNewChat}
            className="w-full flex items-center gap-2 px-4 py-2.5 rounded-lg
              bg-accent-dim/20 hover:bg-accent-dim/30 border border-accent-dim/30
              text-accent text-sm font-medium transition-colors cursor-pointer"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="shrink-0"
            >
              <path
                d="M8 3v10M3 8h10"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            New conversation
          </button>
        </div>

        {/* Conversation list */}
        <div className="flex-1 overflow-y-auto p-2">
          {conversations.length === 0 ? (
            <p className="text-muted text-xs text-center mt-8 px-4">
              No conversations yet. Start a new one to get strategic crypto
              marketing insights.
            </p>
          ) : (
            <div className="space-y-1">
              {conversations.map((conv) => (
                <div
                  key={conv.id}
                  onClick={() => handleSelectConversation(conv.id)}
                  className={`group flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer
                    text-sm transition-colors
                    ${
                      conv.id === activeConversationId
                        ? "bg-surface-hover text-foreground"
                        : "text-muted hover:bg-surface-hover hover:text-foreground"
                    }`}
                >
                  <div className="flex-1 min-w-0">
                    <p className="truncate">{conv.title}</p>
                    <p className="text-xs text-muted mt-0.5">
                      {formatDate(conv.updatedAt)}
                    </p>
                  </div>
                  <button
                    onClick={(e) => handleDelete(e, conv.id)}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded
                      hover:bg-red-500/20 text-muted hover:text-red-400
                      transition-all cursor-pointer"
                    title="Delete conversation"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                    >
                      <path
                        d="M4.5 2.5V1.5a1 1 0 011-1h3a1 1 0 011 1v1M2 3.5h10M3.5 3.5v8a1 1 0 001 1h5a1 1 0 001-1v-8"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-accent-dim/30 pulse-glow flex items-center justify-center">
              <span className="text-accent text-xs font-bold">H</span>
            </div>
            <div>
              <p className="text-xs font-medium text-foreground">Hivemind</p>
              <p className="text-xs text-muted">by Myosin</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
