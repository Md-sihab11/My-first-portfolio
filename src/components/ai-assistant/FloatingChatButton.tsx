"use client";

import Image from "next/image";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { ASSISTANT_AVATAR_SRC, ASSISTANT_NAME, CHAT_WINDOW_ID } from "./types";

interface FloatingChatButtonProps {
  isOpen: boolean;
  onClick: () => void;
}

export const FloatingChatButton = forwardRef<
  HTMLButtonElement,
  FloatingChatButtonProps
>(function FloatingChatButton({ isOpen, onClick }, ref) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-label="Chat with Shihab"
      aria-expanded={isOpen}
      aria-controls={CHAT_WINDOW_ID}
      title="Chat with Shihab"
      className={cn(
        "group fixed bottom-5 right-5 z-[60] flex h-[60px] w-[60px] items-center justify-center rounded-full border border-accent/35 bg-surface-elevated p-1 shadow-glow-lg outline-none transition-all duration-300 ease-out",
        "hover:-translate-y-1 hover:border-accent/70 hover:shadow-[0_14px_45px_-12px_rgb(var(--accent)/0.65)]",
        "focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        isOpen && "border-accent/70"
      )}
    >
      <span className="relative h-[50px] w-[50px] overflow-hidden rounded-full bg-surface-muted">
        <Image
          src={ASSISTANT_AVATAR_SRC}
          alt={ASSISTANT_NAME}
          fill
          sizes="50px"
          className="object-cover transition-transform duration-300 group-hover:scale-110"
        />
      </span>

      <span
        aria-hidden="true"
        className="absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full border-2 border-surface bg-accent shadow-[0_0_12px_rgb(var(--accent)/0.8)]"
      />

      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-full right-0 mb-3 whitespace-nowrap rounded-lg border border-border bg-surface px-3 py-2 text-xs font-medium text-primary opacity-0 shadow-glow transition-all duration-200 group-hover:-translate-y-1 group-hover:opacity-100 group-focus-visible:-translate-y-1 group-focus-visible:opacity-100"
      >
        Chat with Shihab
      </span>
    </button>
  );
});
