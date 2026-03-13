"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect, useRef, useCallback, Suspense } from "react";
import { v4 as uuidv4 } from "uuid";
import { Message, Conversation } from "@/lib/types";
import {
  getConversations,
  getConversation,
  saveConversation,
  generateTitle,
} from "@/lib/conversations";
import Sidebar from "@/components/Sidebar";
import ChatMessage from "@/components/ChatMessage";
import ChatInput from "@/components/ChatInput";

function AgentPageContent() {
  const searchParams = useSearchParams();
  const conversationId = searchParams.get("conversationId") || uuidv4();

  const [messages, setMessages] = useState<Message[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const refreshConversations = useCallback(() => {
    setConversations(getConversations());
  }, []);

  // Load conversation on mount or conversationId change
  useEffect(() => {
    const existing = getConversation(conversationId);
    if (existing) {
      setMessages(existing.messages);
    } else {
      setMessages([]);
    }
    refreshConversations();
  }, [conversationId, refreshConversations]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function handleSend(content: string) {
    const userMessage: Message = {
      id: uuidv4(),
      role: "user",
      content,
      timestamp: Date.now(),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);

    // Save conversation with user message
    const conv: Conversation = {
      id: conversationId,
      title: generateTitle(updatedMessages),
      messages: updatedMessages,
      createdAt:
        getConversation(conversationId)?.createdAt || Date.now(),
      updatedAt: Date.now(),
    };
    saveConversation(conv);
    refreshConversations();

    // Stream assistant response
    setIsStreaming(true);
    const assistantMessage: Message = {
      id: uuidv4(),
      role: "assistant",
      content: "",
      timestamp: Date.now(),
    };

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) throw new Error("Failed to get response");

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let fullContent = "";

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const data = line.slice(6);
              if (data === "[DONE]") continue;
              try {
                const parsed = JSON.parse(data);
                fullContent += parsed.content;
                setMessages([
                  ...updatedMessages,
                  { ...assistantMessage, content: fullContent },
                ]);
              } catch {
                // Skip malformed JSON
              }
            }
          }
        }
      }

      // Save final conversation
      const finalMessages = [
        ...updatedMessages,
        { ...assistantMessage, content: fullContent },
      ];
      setMessages(finalMessages);
      const finalConv: Conversation = {
        ...conv,
        messages: finalMessages,
        updatedAt: Date.now(),
      };
      saveConversation(finalConv);
      refreshConversations();
    } catch (error) {
      console.error("Chat error:", error);
      const errorMessages = [
        ...updatedMessages,
        {
          ...assistantMessage,
          content:
            "Sorry, I encountered an error processing your request. Please try again.",
        },
      ];
      setMessages(errorMessages);
    } finally {
      setIsStreaming(false);
    }
  }

  return (
    <div className="flex h-screen">
      <Sidebar
        conversations={conversations}
        activeConversationId={conversationId}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onConversationsChange={refreshConversations}
      />

      {/* Main chat area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="flex items-center gap-3 px-4 py-3 border-b border-border bg-surface/50 backdrop-blur-sm">
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden p-2 rounded-lg hover:bg-surface-hover transition-colors cursor-pointer"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M3 5h14M3 10h14M3 15h14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-accent-dim/30 pulse-glow flex items-center justify-center">
              <span className="text-accent text-[10px] font-bold">H</span>
            </div>
            <div>
              <h1 className="text-sm font-semibold text-foreground">
                Hivemind Agent
              </h1>
              <p className="text-xs text-muted">
                Crypto Marketing Intelligence
              </p>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-green-500/10 text-green-400 text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
              Online
            </span>
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
                <div className="w-16 h-16 rounded-full bg-accent-dim/20 pulse-glow flex items-center justify-center mb-6">
                  <span className="text-accent text-2xl font-bold">H</span>
                </div>
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  Welcome to Hivemind
                </h2>
                <p className="text-muted text-sm max-w-md mb-8">
                  Your 24/7 crypto marketing strategist. Trained on $5M+ of
                  real DAO output — GTM playbooks, growth frameworks, and
                  battle-tested insights.
                </p>

                {/* Suggestion chips */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg">
                  {[
                    "How should I plan my token launch?",
                    "Help me build a community strategy",
                    "What's the best narrative framework?",
                    "How do I allocate my marketing budget?",
                  ].map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => handleSend(suggestion)}
                      className="px-4 py-3 rounded-xl border border-border bg-surface
                        hover:bg-surface-hover hover:border-accent-dim/30
                        text-sm text-muted hover:text-foreground
                        transition-all text-left cursor-pointer"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} />
            ))}

            {isStreaming && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-accent-dim/30 flex items-center justify-center shrink-0">
                  <span className="text-accent text-xs font-bold">H</span>
                </div>
                <div className="typing-cursor text-muted text-sm">
                  Thinking
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input area */}
        <div className="border-t border-border bg-background/80 backdrop-blur-sm">
          <div className="max-w-3xl mx-auto px-4 py-4">
            <ChatInput onSend={handleSend} disabled={isStreaming} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default function AgentPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-screen">
          <div className="w-8 h-8 rounded-full bg-accent-dim/30 pulse-glow flex items-center justify-center">
            <span className="text-accent text-xs font-bold">H</span>
          </div>
        </div>
      }
    >
      <AgentPageContent />
    </Suspense>
  );
}
