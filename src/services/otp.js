import { eq } from "drizzle-orm";
import { db } from "@/lib/db/index.js";
import { chatUsers, otps } from "@/lib/db/schema.js";
import { CHAT_CONFIG } from "@/config/chat.config.js";
import { SESSION_TTL_SECONDS, getAuthSecret, signJWT } from "@/lib/auth.js";
import { sendMail } from "@/lib/mail.js";

function generateOtpCode() {
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  return String(100000 + (array[0] % 900000));
}

const OTP_RESEND_COOLDOWN_MS = 60 * 1000;

export async function sendChatOtp({ email }) {
  const normalizedEmail = email?.trim().toLowerCase();
  if (!normalizedEmail || !normalizedEmail.includes("@")) {
    return { status: 400, body: { error: "Invalid email address." } };
  }

  const now = Date.now();
  const existingOtp = await db.query.otps.findFirst({
    where: (table, { eq: eqOp }) => eqOp(table.email, normalizedEmail),
  });

  if (
    existingOtp &&
    existingOtp.expires_at - now >
      CHAT_CONFIG.limits.otpExpiryMs - OTP_RESEND_COOLDOWN_MS
  ) {
    return {
      status: 429,
      body: { error: "Please wait a minute before requesting another code." },
    };
  }

  const code = generateOtpCode();
  const expiresAt = now + CHAT_CONFIG.limits.otpExpiryMs;

  await db
    .insert(otps)
    .values({
      email: normalizedEmail,
      code,
      expires_at: expiresAt,
    })
    .onConflictDoUpdate({
      target: otps.email,
      set: {
        code,
        expires_at: expiresAt,
      },
    });

  const mailResult = await sendMail({
    to: normalizedEmail,
    subject: `Verification code: ${code}`,
    html: `
      <div style="font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif; padding: 32px; background: #FAF9F6; color: #1A1A19; border: 1px solid #E5E3DD; max-width: 480px;">
        <h2 style="font-family: Georgia, serif; font-size: 20px; font-weight: 500; margin: 0 0 12px 0; color: #1A1A19;">Verification code</h2>
        <p style="color: #6E6D6A; font-size: 14px; line-height: 1.6; margin: 0 0 24px 0;">Enter this code to continue asking questions on dhaafin.com:</p>
        <div style="font-size: 28px; font-weight: 500; letter-spacing: 0.18em; color: #1A1A19; padding: 16px 20px; background: #F3F1EC; border: 1px solid #E5E3DD; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; margin-bottom: 24px;">${code}</div>
        <p style="color: #6E6D6A; font-size: 12px; line-height: 1.5; margin: 0;">This code expires in 5 minutes. If you did not request it, you can ignore this email.</p>
      </div>
    `,
  });

  return { status: 200, body: { success: true, dev: Boolean(mailResult?.dev) } };
}

export async function verifyChatOtp({ email, code }) {
  const normalizedEmail = email?.trim().toLowerCase();
  const normalizedCode = code?.trim();

  if (!normalizedEmail || !normalizedCode) {
    return { status: 400, body: { error: "Email and code are required" } };
  }

  const otpRecord = await db.query.otps.findFirst({
    where: (table, { eq }) => eq(table.email, normalizedEmail),
  });

  if (!otpRecord) {
    return { status: 400, body: { error: "Invalid verification code" } };
  }

  if (Date.now() > otpRecord.expires_at) {
    await db.delete(otps).where(eq(otps.email, normalizedEmail));
    return { status: 400, body: { error: "Verification code expired" } };
  }

  if (otpRecord.code !== normalizedCode) {
    return { status: 400, body: { error: "Invalid verification code" } };
  }

  await db.delete(otps).where(eq(otps.email, normalizedEmail));

  const now = new Date().toISOString();
  try {
    await db
      .insert(chatUsers)
      .values({
        email: normalizedEmail,
        verified_at: now,
        last_active: now,
        query_count: 0,
      })
      .onConflictDoUpdate({
        target: chatUsers.email,
        set: { last_active: now },
      });
  } catch (dbErr) {
    console.error("Failed logging chat user:", dbErr);
  }

  const secret = getAuthSecret({ allowFallback: true });
  const token = await signJWT({ email: normalizedEmail }, secret, SESSION_TTL_SECONDS);

  return { status: 200, body: { success: true, token } };
}
