"use client";

import { CallDetailSidebar } from "@/components/call-detail-sidebar";
import { CallLogsFilters } from "@/components/call-logs-filters";
import { CallLogsTable } from "@/components/call-logs-table";
import { hasActiveFilters, type CallLogsParams } from "@/lib/call-logs-params";
import type { Conversation } from "@/types/conversation";
import { useState } from "react";

interface CallLogsSectionProps {
  conversations: Conversation[];
  params: CallLogsParams;
}

export function CallLogsSection({
  conversations,
  params,
}: CallLogsSectionProps) {
  const [selectedConversation, setSelectedConversation] =
    useState<Conversation | null>(null);

  return (
    <>
      <CallLogsFilters params={params} />
      <CallLogsTable
        conversations={conversations}
        selectedId={selectedConversation?.id ?? null}
        onSelect={setSelectedConversation}
        params={params}
        hasFilters={hasActiveFilters(params)}
      />
      <CallDetailSidebar
        conversation={selectedConversation}
        onClose={() => setSelectedConversation(null)}
      />
    </>
  );
}
