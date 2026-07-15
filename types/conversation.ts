export type ConversationChannel = "voice" | "chat";
export type ConversationStatus = "in_progress" | "completed" | "dropped";

export interface AikagUser {
  phone_number: string | null;
}

export interface Conversation {
  id: string;
  user_id: string | null;
  retell_call_id: string | null;
  channel: ConversationChannel | null;
  transcript: string | null;
  status: ConversationStatus | null;
  created_at: string | null;
  duration: number | null;
  recording_url: string | null;
  call_cost: number | null;
  call_summary: string | null;
  call_start: string | null;
  output_url: string | null;
  aikag_users: AikagUser | null;
}
