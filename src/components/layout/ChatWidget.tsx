"use client";

import Link from "next/link";
import { useState } from "react";
import { MessageSquare, X } from "lucide-react";
import { PlaceholderBadge } from "@/components/ui/Placeholder";

/**
 * Chat/support widget (handoff section 8: "if enabled").
 * Rendered only when site.flags.chatWidget is true. Replace the panel body
 * with your chat provider's embed.
 */
export function ChatWidget() {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed right-5 bottom-5 z-[55]">
      {open && (
        <div
          id="chat-panel"
          role="dialog"
          aria-label="Chat with us"
          className="animate-fade-up mb-3 w-80 rounded-[var(--radius-card)] border border-line bg-white p-5 shadow-pop"
        >
          <div className="flex items-center justify-between">
            <p className="font-semibold">Chat with us</p>
            <PlaceholderBadge>Placeholder</PlaceholderBadge>
          </div>
          <p className="mt-2 text-sm text-muted">Connect a chat provider to enable live conversations. Until then, visit the support centre.</p>
          <Link href="/support/" className="mt-4 inline-block text-sm font-semibold underline underline-offset-4">
            Go to support
          </Link>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="chat-panel"
        aria-label={open ? "Close chat" : "Open chat"}
        className="ml-auto flex size-14 items-center justify-center rounded-full bg-ink text-white shadow-pop hover:bg-ink-2"
      >
        {open ? <X aria-hidden="true" className="size-6" /> : <MessageSquare aria-hidden="true" className="size-6" />}
      </button>
    </div>
  );
}
