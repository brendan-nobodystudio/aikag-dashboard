"use client";

import { formatCurrency, formatDateTime, formatDuration } from "@/lib/format";
import type { Conversation } from "@/types/conversation";

interface CallLogsTableProps {
  conversations: Conversation[];
  selectedId: string | null;
  onSelect: (conversation: Conversation) => void;
}

function UrlLink({ url, label }: { url: string | null; label: string }) {
  if (!url) {
    return <span className="text-zinc-400">—</span>;
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-blue-600 hover:text-blue-700"
      onClick={(event) => event.stopPropagation()}
    >
      {label}
    </a>
  );
}

export function CallLogsTable({
  conversations,
  selectedId,
  onSelect,
}: CallLogsTableProps) {
  if (conversations.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-zinc-200 bg-white px-6 py-16 text-center">
        <p className="text-lg font-medium text-zinc-900">No call logs yet</p>
        <p className="mt-2 text-sm text-zinc-500">
          Conversations from Supabase will appear here once they are recorded.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-zinc-200 text-sm">
          <thead className="bg-zinc-50">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-zinc-500">
                Call start
              </th>
              <th className="px-4 py-3 text-left font-medium text-zinc-500">
                Phone number
              </th>
              <th className="px-4 py-3 text-left font-medium text-zinc-500">
                Duration
              </th>
              <th className="px-4 py-3 text-left font-medium text-zinc-500">
                Recording
              </th>
              <th className="px-4 py-3 text-left font-medium text-zinc-500">
                Output
              </th>
              <th className="px-4 py-3 text-left font-medium text-zinc-500">
                Cost
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {conversations.map((conversation) => {
              const isSelected = conversation.id === selectedId;

              return (
                <tr
                  key={conversation.id}
                  onClick={() => onSelect(conversation)}
                  className={`cursor-pointer transition hover:bg-zinc-50/80 ${
                    isSelected ? "bg-blue-50/70" : ""
                  }`}
                >
                  <td className="whitespace-nowrap px-4 py-3 text-zinc-900">
                    {formatDateTime(
                      conversation.call_start ?? conversation.created_at,
                    )}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-zinc-700">
                    {conversation.aikag_users?.phone_number ?? "—"}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-zinc-700">
                    {formatDuration(conversation.duration)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <UrlLink url={conversation.recording_url} label="Open" />
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <UrlLink url={conversation.output_url} label="Open" />
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-zinc-700">
                    {formatCurrency(conversation.call_cost)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
    </div>
  );
}
