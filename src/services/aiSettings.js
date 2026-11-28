import { db } from "@/lib/db/index.js";
import { aiSettings } from "@/lib/db/schema.js";
import { CHAT_CONFIG } from "@/config/chat.config.js";
import { eq, sql } from "drizzle-orm";

function resolveProvider(provider, fallback = "naraya") {
  if (
    typeof provider === "string" &&
    Object.prototype.hasOwnProperty.call(CHAT_CONFIG.providers, provider)
  ) {
    return provider;
  }
  return fallback;
}

export async function getAISettings() {
  try {
    const settings = await db.query.aiSettings.findFirst({
      where: (table, { eq }) => eq(table.id, "default"),
    });

    if (settings) {
      return {
        ...settings,
        provider: resolveProvider(settings.provider),
      };
    }
  } catch (error) {
    console.error("Error reading aiSettings from DB, using fallback:", error);
  }

  // Resilient fallback to static config if DB record not found
  return {
    id: "default",
    is_enabled: true,
    provider: "naraya",
    model: CHAT_CONFIG.provider.model,
    temperature: CHAT_CONFIG.provider.temperature,
    system_prompt: null,
  };
}

export async function updateAISettings({
  is_enabled,
  provider,
  model,
  temperature,
  system_prompt,
}) {
  const current = await getAISettings();
  const validProvider = resolveProvider(provider, current.provider || "naraya");
  const payload = {
    id: "default",
    is_enabled: typeof is_enabled === "boolean" ? is_enabled : current.is_enabled,
    provider: validProvider,
    model: model?.trim() || current.model,
    temperature: typeof temperature === "number" ? temperature : current.temperature,
    system_prompt: system_prompt !== undefined ? (system_prompt?.trim() || null) : current.system_prompt,
    updated_at: sql`(CURRENT_TIMESTAMP)`,
  };

  await db
    .insert(aiSettings)
    .values(payload)
    .onConflictDoUpdate({
      target: aiSettings.id,
      set: payload,
    });

  return {
    id: "default",
    is_enabled: payload.is_enabled,
    provider: payload.provider,
    model: payload.model,
    temperature: payload.temperature,
    system_prompt: payload.system_prompt,
    updated_at: new Date().toISOString(),
  };
}
