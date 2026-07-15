"use client";

import { SortableHeader } from "@/components/sortable-header";
import { formatCurrency, formatDateTime, formatDuration } from "@/lib/format";
import type { CallLogsParams } from "@/lib/call-logs-params";
import type { Conversation, ConversationChannel } from "@/types/conversation";

const channelStyles: Record<ConversationChannel, string> = {
  voice: "bg-sky-50 text-sky-700 ring-sky-600/20",
  chat: "bg-violet-50 text-violet-700 ring-violet-600/20",
};

const channelLabels: Record<ConversationChannel, string> = {
  voice: "Voice",
  chat: "Chat",
};

function ChannelBadge({ channel }: { channel: ConversationChannel | null }) {
  if (!channel) {
    return <span className="text-zinc-400">—</span>;
  }

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${channelStyles[channel]}`}
    >
      {channelLabels[channel]}
    </span>
  );
}

interface CallLogsTableProps {
  conversations: Conversation[];
  selectedId: string | null;
  onSelect: (conversation: Conversation) => void;
  params: CallLogsParams;
  hasFilters: boolean;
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
  params,
  hasFilters,
}: CallLogsTableProps) {
  if (conversations.length === 0) {
    return (
      <div className="px-6 py-16 text-center">
        <p className="text-lg font-medium text-zinc-900">
          {hasFilters ? "No calls match your filters" : "No call logs yet"}
        </p>
        <p className="mt-2 text-sm text-zinc-500">
          {hasFilters
            ? "Try adjusting the date range or duration filters."
            : "Conversations from Supabase will appear here once they are recorded."}
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-zinc-200 text-sm">
        <thead className="bg-zinc-50">
          <tr>
            <th className="px-4 py-3 text-left font-medium">
              <SortableHeader label="Call start" column="call_start" params={params} />
            </th>
            <th className="px-4 py-3 text-left font-medium">
              <SortableHeader
                label="Phone number"
                column="phone_number"
                params={params}
              />
            </th>
            <th className="px-4 py-3 text-left font-medium text-zinc-500">
              Channel
            </th>
            <th className="px-4 py-3 text-left font-medium">
              <SortableHeader label="Duration" column="duration" params={params} />
            </th>
            <th className="px-4 py-3 text-left font-medium text-zinc-500">
              Recording
            </th>
            <th className="px-4 py-3 text-left font-medium text-zinc-500">
              Output
            </th>
            <th className="px-4 py-3 text-left font-medium">
              <SortableHeader label="Cost" column="call_cost" params={params} />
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
                <td className="whitespace-nowrap px-4 py-3">
                  <ChannelBadge channel={conversation.channel} />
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
