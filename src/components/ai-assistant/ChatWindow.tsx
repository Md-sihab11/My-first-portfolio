"use client";

import { useEffect, useRef } from "react";
import type { KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { ChatHeader } from "./ChatHeader";
import { ChatInput } from "./ChatInput";
import { ChatMessages } from "./ChatMessages";
import { SuggestedQuestions } from "./SuggestedQuestions";
import { CHAT_WINDOW_ID } from "./types";
import type { ChatMessageData } from "./types";

interface ChatWindowProps {
  isOpen: boolean;
  isMinimized: boolean;
  messages: ChatMessageData[];
  isLoading: boolean;
  error: string | null;
  onSend: (message: string) => void;
  onClear: () => void;
  onMinimize: () => void;
  onClose: () => void;
}

export function ChatWindow({
  isOpen,
  isMinimized,
  messages,
  isLoading,
  error,
  onSend,
  onClear,
  onMinimize,
  onClose,
}: ChatWindowProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const hasUserMessage = messages.some((message) => message.role === "user");

  useEffect(() => {
    if (isOpen) closeButtonRef.current?.focus();
  }, [isOpen]);

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    }
  }

  return (
    <section
      id={CHAT_WINDOW_ID}
      role="dialog"
      aria-modal={false}
      aria-labelledby="shihab-ai-assistant-title"
      aria-hidden={!isOpen}
      inert={!isOpen}
      onKeyDown={handleKeyDown}
      className={cn(
        "fixed z-[60] flex flex-col overflow-hidden rounded-[20px] border border-border bg-surface text-primary shadow-[0_24px_80px_-24px_rgb(0_0_0/0.55)] ring-1 ring-white/5 transition-all duration-300 ease-out",
        isOpen
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-4 scale-95 opacity-0",
        isMinimized
          ? "inset-x-2 bottom-24 top-auto h-auto sm:inset-auto sm:bottom-24 sm:right-5 sm:w-[380px]"
          : "inset-2 sm:inset-auto sm:bottom-24 sm:right-5 sm:h-[550px] sm:w-[380px]",
        isOpen ? "sm:translate-y-0" : "sm:translate-y-4"
      )}
    >
      <span id="shihab-ai-assistant-title" className="sr-only">
        Shihab AI Assistant
      </span>
      <ChatHeader
        onClear={onClear}
        onMinimize={onMinimize}
        onClose={onClose}
        closeButtonRef={closeButtonRef}
      />

      {!isMinimized && (
        <>
          <ChatMessages messages={messages} isLoading={isLoading} error={error}>
            {!hasUserMessage && (
              <SuggestedQuestions
                onSelect={(question) => onSend(question)}
                disabled={isLoading}
              />
            )}
          </ChatMessages>
          <ChatInput
            onSend={onSend}
            isLoading={isLoading}
            disabled={!isOpen}
          />
        </>
      )}
    </section>
  );
}
