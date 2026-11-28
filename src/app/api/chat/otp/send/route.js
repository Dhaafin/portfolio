import { sendChatOtp } from "@/services/otp.js";

export async function POST(req) {
  try {
    const { email, turnstileToken } = await req.json();
    const result = await sendChatOtp({ email, turnstileToken });
    return Response.json(result.body, { status: result.status });
  } catch (error) {
    console.error("OTP send error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}
