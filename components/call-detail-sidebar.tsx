"use client";

import { formatCurrency, formatDateTime, formatDuration } from "@/lib/format";
import type { Conversation } from "@/types/conversation";
import { useEffect } from "react";

interface CallDetailSidebarProps {
  conversation: Conversation | null;
  onClose: () => void;
}

export function CallDetailSidebar({
  conversation,
  onClose,
}: CallDetailSidebarProps) {
  useEffect(() => {
    if (!conversation) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [conversation, onClose]);

  if (!conversation) {
    return null;
  }

  const phoneNumber = conversation.aikag_users?.phone_number;
  const isChat = conversation.channel === "chat";
  const typeLabel = isChat ? "Chat" : "Call";

  return (
    <>
      <button
        type="button"
        aria-label={`Close ${typeLabel.toLowerCase()} details`}
        className="fixed inset-0 z-40 bg-zinc-900/30 backdrop-blur-[1px]"
        onClick={onClose}
      />

      <aside className="fixed inset-y-0 right-0 z-50 flex w-full max-w-lg flex-col border-l border-zinc-200 bg-white shadow-xl">
        <div className="flex items-start justify-between border-b border-zinc-200 px-6 py-5">
          <div>
            <p className="text-sm font-medium text-zinc-500">{typeLabel} details</p>
            <h3 className="mt-1 text-lg font-semibold text-zinc-900">
              {phoneNumber ?? "Unknown number"}
            </h3>
            <p className="mt-1 text-sm text-zinc-500">
              {formatDateTime(conversation.call_start ?? conversation.created_at)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-800"
            aria-label="Close sidebar"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-5 w-5"
            >
              <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 border-b border-zinc-200 px-6 py-4 text-sm">
          <div>
            <p className="text-zinc-500">Duration</p>
            <p className="mt-1 font-medium text-zinc-900">
              {formatDuration(conversation.duration)}
            </p>
          </div>
          <div>
            <p className="text-zinc-500">Cost</p>
            <p className="mt-1 font-medium text-zinc-900">
              {formatCurrency(conversation.call_cost)}
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          <section className="mb-6">
            <h4 className="text-sm font-semibold text-zinc-900">
              {typeLabel} summary
            </h4>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-zinc-700">
              {conversation.call_summary?.trim() || "No summary available."}
            </p>
          </section>

          <section>
            <h4 className="text-sm font-semibold text-zinc-900">Transcript</h4>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-zinc-700">
              {conversation.transcript?.trim() || "No transcript available."}
            </p>
          </section>
        </div>
      </aside>
    </>
  );
}
