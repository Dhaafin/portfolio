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

export async function verifyTurnstileToken(token) {
  if (!token) return false;
  try {
    const body = new URLSearchParams({
      secret: process.env.TURNSTILE_SECRET_KEY || "",
      response: token,
    });

    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      }
    );
    const data = await res.json();
    return Boolean(data.success);
  } catch (error) {
    console.error("Turnstile verification error:", error);
    return false;
  }
}

export async function sendChatOtp({ email, turnstileToken }) {
  const normalizedEmail = email?.trim().toLowerCase();
  if (!normalizedEmail || !normalizedEmail.includes("@")) {
    return { status: 400, body: { error: "Invalid email address" } };
  }

  if (process.env.TURNSTILE_SECRET_KEY) {
    const isValidTurnstile = await verifyTurnstileToken(turnstileToken);
    if (!isValidTurnstile) {
      return { status: 400, body: { error: "Captcha verification failed" } };
    }
  }

  const code = generateOtpCode();
  const expiresAt = Date.now() + CHAT_CONFIG.limits.otpExpiryMs;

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
    subject: `Verification Code: ${code}`,
    html: `
      <div style="font-family: sans-serif; padding: 24px; background: #050505; color: #fff; border-radius: 16px; border: 1px solid #222;">
        <h2 style="font-size: 20px; font-weight: 700; margin-bottom: 16px;">Chatbot Verification Code</h2>
        <p style="color: #888; font-size: 14px;">Use the following OTP code to access the portfolio assistant:</p>
        <div style="font-size: 32px; font-weight: 700; letter-spacing: 0.1em; color: #A78BFA; margin: 24px 0; font-family: monospace;">${code}</div>
        <p style="color: #444; font-size: 11px;">This code is valid for 5 minutes. If you did not request this, you can ignore this email.</p>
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
