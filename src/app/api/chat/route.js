import { getAISettings } from "@/services/aiSettings.js";
import {
  buildPortfolioContext,
  checkChatQuota,
  extractClientIp,
  logChatInteraction,
  requestAICompletion,
  verifyChatAuthHeader,
} from "@/services/chat.js";

export async function POST(req) {
  try {
    const aiSettings = await getAISettings();
    if (!aiSettings.is_enabled) {
      return Response.json(
        {
          error:
            "The AI assistant is temporarily on standby. Please try again later.",
        },
        { status: 503 }
      );
    }

    const { message, sessionId: bodySessionId } = await req.json();
    if (!message || !message.trim()) {
      return Response.json({ error: "Message is required" }, { status: 400 });
    }

    const sessionId =
      bodySessionId || req.headers.get("x-session-id") || "anonymous-session";
    const clientIp = extractClientIp(req);

    const auth = await verifyChatAuthHeader(req.headers.get("authorization"));
    if (auth.invalidToken) {
      return Response.json({ error: "Invalid session token" }, { status: 401 });
    }

    const quota = await checkChatQuota({
      isAuthenticated: auth.isAuthenticated,
      email: auth.email,
      clientIp,
    });
    if (!quota.allowed) {
      return Response.json(quota.body, { status: quota.status });
    }

    const context = await buildPortfolioContext();
    const completion = await requestAICompletion({
      message,
      context,
      aiSettings,
    });

    if (completion.failed) {
      return Response.json(
        { error: completion.error },
        { status: completion.status }
      );
    }

    await logChatInteraction({
      sessionId,
      clientIp,
      email: auth.email,
      message,
      reply: completion.reply,
    });

    return Response.json({ reply: completion.reply });
  } catch (error) {
    console.error("Chat API error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}
