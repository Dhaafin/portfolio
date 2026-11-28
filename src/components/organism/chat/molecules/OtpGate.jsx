"use client";

import Text from "@/components/atoms/Text";
import Input from "@/components/atoms/Input";
import Button from "@/components/atoms/Button";
import Spinner from "@/components/atoms/Spinner";
import { CHAT_CONFIG } from "@/config/chat.config.js";

export default function OtpGate({
  loading,
  error,
  otpSent,
  email,
  setEmail,
  otpCode,
  setOtpCode,
  handleSendOtp,
  handleVerifyOtp,
  setNeedsVerification,
  setOtpSent,
  turnstileContainerRef,
  turnstileToken,
  hasTurnstileKey,
}) {
  return (
    <div className="absolute inset-0 bg-light-surface px-lg py-xl flex flex-col justify-center z-10 overflow-y-auto">
      {loading ? (
        <div className="flex flex-col items-start gap-md py-xl">
          <Spinner size="sm" tone="light" />
          <div className="flex flex-col gap-xs">
            <Text as="p" variant="headline-sm" tone="light">
              {otpSent ? "Verifying code…" : "Sending verification code…"}
            </Text>
            <Text as="p" variant="body-sm" tone="light-muted">
              Please wait a moment.
            </Text>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-lg">
          <div className="flex flex-col gap-sm">
            <Text as="h3" variant="headline-md" tone="light">
              Verify your email
            </Text>
            <Text as="p" variant="body-md" tone="light-muted">
              You have used your {CHAT_CONFIG.limits.freeQueriesPerIp} free
              questions. Enter your email to receive a 6-digit code and unlock{" "}
              {CHAT_CONFIG.limits.authQueriesPerEmail} more.
            </Text>
          </div>

          {error && (
            <div
              role="alert"
              className="border border-[#8B2626]/40 bg-light-surface-container-low px-md py-sm"
            >
              <Text as="p" variant="body-sm" className="text-[#8B2626]">
                {error}
              </Text>
            </div>
          )}

          {!otpSent ? (
            <form onSubmit={handleSendOtp} className="flex flex-col gap-md">
              <Input
                id="chat-otp-email"
                type="email"
                label="Email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />

              <div
                ref={turnstileContainerRef}
                className="min-h-[65px] flex items-center"
              />

              <Button
                type="submit"
                variant="solid"
                tone="light"
                disabled={loading || (hasTurnstileKey && !turnstileToken)}
                className="w-full"
              >
                Send code
              </Button>

              <Button
                type="button"
                variant="tertiary"
                tone="light"
                size="sm"
                onClick={() => setNeedsVerification(false)}
                className="self-center"
              >
                Cancel
              </Button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="flex flex-col gap-md">
              <Input
                id="chat-otp-code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                label={`Verification code sent to ${email}`}
                required
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                placeholder="Enter 6-digit code"
                className="tabular-nums tracking-widest"
              />

              <Button
                type="submit"
                variant="solid"
                tone="light"
                disabled={loading}
                className="w-full"
              >
                Verify
              </Button>

              <div className="flex items-center justify-between pt-xs">
                <Button
                  type="button"
                  variant="tertiary"
                  tone="light"
                  size="sm"
                  onClick={() => setOtpSent(false)}
                >
                  ← Back
                </Button>
                <Button
                  type="button"
                  variant="link-muted"
                  tone="light"
                  size="sm"
                  onClick={handleSendOtp}
                  className="text-body-sm"
                >
                  Resend code
                </Button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
