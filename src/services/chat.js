import { and, count, eq, isNull, sql } from "drizzle-orm";
import { db } from "@/lib/db/index.js";
import {
  certifications,
  chatLogs,
  chatMessages,
  chatUsers,
  documents,
  experiences,
  projects,
} from "@/lib/db/schema.js";
import { CHAT_CONFIG } from "@/config/chat.config.js";
import { getAuthSecret, verifyJWT } from "@/lib/auth.js";
import { sendMail } from "@/lib/mail.js";
import { updateAISettings } from "@/services/aiSettings.js";

function formatList(value, separator, fallback = "") {
  if (!value) return fallback;
  if (Array.isArray(value)) return value.join(separator);
  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed)) return parsed.join(separator);
  } catch {
    // Fallback to raw string representation
  }
  return String(value);
}

export function extractClientIp(req) {
  const rawIp =
    req.headers.get("x-forwarded-for") ||
    req.headers.get("x-real-ip") ||
    "127.0.0.1";
  return rawIp.split(",")[0].trim();
}

export async function verifyChatAuthHeader(authHeader) {
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return { isAuthenticated: false, email: null, invalidToken: false };
  }

  const token = authHeader.substring(7);
  const secret = getAuthSecret({ allowFallback: true });
  const payload = await verifyJWT(token, secret);

  if (!payload?.email) {
    return { isAuthenticated: false, email: null, invalidToken: true };
  }

  return {
    isAuthenticated: true,
    email: payload.email.toLowerCase(),
    invalidToken: false,
  };
}

export async function checkChatQuota({ isAuthenticated, email, clientIp }) {
  if (isAuthenticated) {
    if (email === CHAT_CONFIG.ownerEmail) {
      return { allowed: true };
    }

    const rows = await db
      .select({ total: count() })
      .from(chatLogs)
      .where(eq(chatLogs.email, email));
    const total = Number(rows[0]?.total ?? 0);

    if (total >= CHAT_CONFIG.limits.authQueriesPerEmail) {
      return {
        allowed: false,
        status: 403,
        body: {
          error: `Query limit reached. Maximum ${CHAT_CONFIG.limits.authQueriesPerEmail} queries allowed.`,
        },
      };
    }

    return { allowed: true };
  }

  const rows = await db
    .select({ total: count() })
    .from(chatLogs)
    .where(and(eq(chatLogs.ip, clientIp), isNull(chatLogs.email)));
  const total = Number(rows[0]?.total ?? 0);

  if (total >= CHAT_CONFIG.limits.freeQueriesPerIp) {
    return {
      allowed: false,
      status: 401,
      body: {
        needsVerification: true,
        error: "Free query limit reached. Please verify email.",
      },
    };
  }

  return { allowed: true };
}

export async function buildPortfolioContext() {
  const [allDocs, allProjects, allExperiences, allCertifications] =
    await Promise.all([
      db.select().from(documents),
      db.select().from(projects),
      db.select().from(experiences),
      db.select().from(certifications),
    ]);

  const docsContext = allDocs
    .map(
      (doc) =>
        `[Document - Category: ${doc.category || "General"}] ${doc.title}:\n${doc.content}`
    )
    .join("\n\n");

  const projectsContext = allProjects
    .map((proj) => {
      const highlightMarker = proj.is_featured
        ? " [HIGHLIGHTED/FEATURED PROJECT - The owner wants to highlight/showcase this project]"
        : "";
      return `[Project] ${proj.title} (${proj.year})${highlightMarker} - Role: ${proj.role}. Type: ${proj.project_type}. Tech Stack: ${formatList(proj.technologies, ", ", "none")}.\nDescription: ${proj.description}\nDetails: ${proj.details || "None"}`;
    })
    .join("\n\n");

  const experiencesContext = allExperiences
    .map(
      (exp) =>
        `[Experience] Company: ${exp.company}. Role: ${exp.role} (${exp.period || exp.year}). Era: ${exp.era}.\nPoints: ${formatList(exp.points, ". ")}\nSkills Used: ${formatList(exp.skills, ", ", "none")}`
    )
    .join("\n\n");

  const certificationsContext = allCertifications
    .map(
      (cert) =>
        `[Certification] ${cert.title} issued by ${cert.issuer} (${cert.issue_date || ""}). Skills: ${formatList(cert.skills, ", ", "none")}`
    )
    .join("\n\n");

  return [
    "=== Documents & Bio ===",
    docsContext || "No custom documents.",
    "=== Projects ===",
    projectsContext || "No projects listed.",
    "=== Work Experience ===",
    experiencesContext || "No experience listed.",
    "=== Certifications ===",
    certificationsContext || "No certifications listed.",
  ].join("\n\n");
}

async function triggerApiFailsafe(apiErr) {
  await Promise.allSettled([
    updateAISettings({ is_enabled: false }).catch((dbErr) => {
      console.error("Failed to pause chatbot in ai_settings:", dbErr);
    }),
    sendMail({
      to: CHAT_CONFIG.ownerEmail,
      subject: "ALERT: Portfolio Chatbot Paused (API Down)",
      html: `
        <div style="font-family: sans-serif; padding: 24px; background: #050505; color: #fff; border-radius: 16px; border: 1px solid #222;">
          <h2 style="font-size: 20px; font-weight: 700; color: #EF4444; margin-bottom: 16px;">AI Chatbot Deactivated</h2>
          <p style="color: #ccc; font-size: 14px;">The portfolio chatbot was automatically placed on standby due to an API completion error:</p>
          <div style="background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.2); padding: 16px; border-radius: 8px; font-family: monospace; font-size: 12px; color: #FCA5A5; margin: 16px 0;">
            ${apiErr?.message || "Network connection failure"}
          </div>
          <p style="color: #888; font-size: 13px;">To reactivate the chatbot, log into the Admin Panel, go to <strong>Settings</strong> and toggle the AI Assistant switch back to <strong>Active</strong>.</p>
        </div>
      `,
    }).catch((mailErr) => {
      console.error("Failed to send alert email:", mailErr);
    }),
  ]);
}

function resolveProviderRuntime(providerId) {
  const key = providerId === "clouvia" ? "clouvia" : "naraya";
  const base = CHAT_CONFIG.providers[key];
  const envBaseUrl =
    key === "clouvia"
      ? process.env.CLOUVIA_BASE_URL
      : process.env.NARAYA_BASE_URL;
  const apiKey =
    key === "clouvia" ? process.env.CLOUVIA_API_KEY : process.env.AI_API_KEY;

  return {
    id: base.id,
    label: base.label,
    defaultModel: base.defaultModel,
    baseUrl: (envBaseUrl?.trim() || base.baseUrl).replace(/\/+$/, ""),
    apiKey,
  };
}

export async function requestAICompletion({ message, context, aiSettings }) {
  const systemPrompt = aiSettings.system_prompt
    ? `${aiSettings.system_prompt}\n\nVerified context:\n---\n${context}\n---`
    : CHAT_CONFIG.systemPrompt(context);

  const provider = resolveProviderRuntime(aiSettings.provider);

  if (!provider.apiKey) {
    console.log(`\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    console.log(
      `[DEV MODE] API key missing for ${provider.label}. Mocking response for: "${message}"`
    );
    console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);
    return {
      reply: `[DEV MODE] This is a simulated response. To enable real AI responses for ${provider.label}, please add its API key to your .env.local file. Received message: "${message}"`,
    };
  }

  try {
    const response = await fetch(`${provider.baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${provider.apiKey}`,
      },
      body: JSON.stringify({
        model: aiSettings.model || provider.defaultModel,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message },
        ],
        temperature:
          typeof aiSettings.temperature === "number"
            ? aiSettings.temperature
            : CHAT_CONFIG.provider.temperature,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `${provider.label} API error`);
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content;

    if (!reply) {
      throw new Error(`Empty completion response from ${provider.label}`);
    }

    return { reply };
  } catch (apiErr) {
    console.error("API completions request failed, triggering failsafe:", apiErr);
    await triggerApiFailsafe(apiErr);
    return {
      failed: true,
      status: 503,
      error: "The AI assistant is temporarily on standby. Please try again later.",
    };
  }
}

export async function logChatInteraction({
  sessionId,
  clientIp,
  email,
  message,
  reply,
}) {
  const now = new Date().toISOString();

  const tasks = [
    db
      .insert(chatMessages)
      .values([
        {
          id: crypto.randomUUID(),
          session_id: sessionId,
          email,
          role: "user",
          content: message,
        },
        {
          id: crypto.randomUUID(),
          session_id: sessionId,
          email,
          role: "assistant",
          content: reply,
        },
      ])
      .catch((err) => {
        console.error("Failed to log chat messages to database:", err);
      }),
    db
      .insert(chatLogs)
      .values({
        id: crypto.randomUUID(),
        ip: clientIp,
        email,
      })
      .catch((err) => {
        console.error("Failed to log chat query to database:", err);
      }),
  ];

  if (email) {
    tasks.push(
      db
        .insert(chatUsers)
        .values({
          email,
          verified_at: now,
          query_count: 1,
          last_active: now,
        })
        .onConflictDoUpdate({
          target: chatUsers.email,
          set: {
            query_count: sql`COALESCE(${chatUsers.query_count}, 0) + 1`,
            last_active: now,
          },
        })
        .catch((err) => {
          console.error("Failed updating chat user analytics:", err);
        })
    );
  }

  await Promise.all(tasks);
}
