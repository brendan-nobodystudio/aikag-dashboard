"use client";

import { CallDetailSidebar } from "@/components/call-detail-sidebar";
import { CallLogsTable } from "@/components/call-logs-table";
import type { Conversation } from "@/types/conversation";
import { useState } from "react";

interface CallLogsSectionProps {
  conversations: Conversation[];
}

export function CallLogsSection({ conversations }: CallLogsSectionProps) {
  const [selectedConversation, setSelectedConversation] =
    useState<Conversation | null>(null);

  return (
    <>
      <CallLogsTable
        conversations={conversations}
        selectedId={selectedConversation?.id ?? null}
        onSelect={setSelectedConversation}
      />
      <CallDetailSidebar
        conversation={selectedConversation}
        onClose={() => setSelectedConversation(null)}
      />
    </>
  );
}
