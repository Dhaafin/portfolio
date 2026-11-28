import { verifyChatOtp } from "@/services/otp.js";

export async function POST(req) {
  try {
    const { email, code } = await req.json();
    const result = await verifyChatOtp({ email, code });
    return Response.json(result.body, { status: result.status });
  } catch (error) {
    console.error("OTP verification error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}
