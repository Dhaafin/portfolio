import { desc } from "drizzle-orm";
import { db } from "@/lib/db/index.js";
import { chatMessages } from "@/lib/db/schema.js";
import AdminPageHeader from "@/components/organism/admin/shared/AdminPageHeader";
import ChatLogsViewer from "@/components/organism/admin/ChatLogsViewer";

export const metadata = {
  title: "Chat logs — Dhaafin",
  description: "Conversation history and visitor inquiries.",
};

export default async function AdminChatLogsPage() {
  const messages = await db
    .select()
    .from(chatMessages)
    .orderBy(desc(chatMessages.created_at));

  const sessionCount = new Set(messages.map((m) => m.session_id)).size;
  const messageCount = messages.length;

  return (
    <div className="flex flex-col gap-section">
      <AdminPageHeader
        title="Chat logs"
        description="Conversation history and visitor inquiries."
        meta={`${sessionCount} ${sessionCount === 1 ? "session" : "sessions"} · ${messageCount} ${messageCount === 1 ? "message" : "messages"}`}
      />

      <ChatLogsViewer initialMessages={messages} />
    </div>
  );
}
