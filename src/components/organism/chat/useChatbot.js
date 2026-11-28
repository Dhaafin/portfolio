"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { CHAT_CONFIG } from "@/config/chat.config.js";

function createMessageId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export default function useChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSystemPaused, setIsSystemPaused] = useState(false);
  const [email, setEmail] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [token, setToken] = useState(null);
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Ask me a question about Dhaafin’s projects, experience, or background.",
    },
  ]);
  const [input, setInput] = useState("");
  const [turnstileToken, setTurnstileToken] = useState(null);
  const [needsVerification, setNeedsVerification] = useState(false);
  const [queriesLeft, setQueriesLeft] = useState(
    CHAT_CONFIG.limits.freeQueriesPerIp
  );
  const [loadingText, setLoadingText] = useState("Thinking…");
  const [suggestedQuestions, setSuggestedQuestions] = useState(() =>
    CHAT_CONFIG.questionPool.slice(0, 3)
  );

  const messagesEndRef = useRef(null);
  const turnstileContainerRef = useRef(null);
  const widgetRef = useRef(null);
  const toggleButtonRef = useRef(null);
  const closeButtonRef = useRef(null);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    requestAnimationFrame(() => {
      toggleButtonRef.current?.focus();
    });
  }, []);

  // Lock background scroll and listen for Escape while the drawer is open
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.lenis?.stop?.();
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.lenis?.start?.();
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose]);

  // Fetch status on mount
  useEffect(() => {
    let cancelled = false;

    async function checkStatus() {
      try {
        const res = await fetch("/api/chat/status");
        const data = await res.json();
        if (!cancelled && data.paused) {
          setIsSystemPaused(true);
          setIsOpen(false);
        }
      } catch (err) {
        console.error("Failed to check status:", err);
      }
    }

    checkStatus();
    return () => {
      cancelled = true;
    };
  }, []);

  // Hydrate saved session state from localStorage on mount
  useEffect(() => {
    const savedToken = localStorage.getItem("chat_session_token");
    const savedEmail = localStorage.getItem("chat_user_email");
    const savedCount = localStorage.getItem("chat_free_count");

    let sessionId = localStorage.getItem("chat_session_id");
    if (!sessionId) {
      sessionId = createMessageId();
      localStorage.setItem("chat_session_id", sessionId);
    }

    const shuffled = [...CHAT_CONFIG.questionPool]
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);

    const frame = requestAnimationFrame(() => {
      if (savedToken) {
        setToken(savedToken);
        setEmail(savedEmail || "");
      }
      if (savedCount) {
        setQueriesLeft(
          Math.max(
            0,
            CHAT_CONFIG.limits.freeQueriesPerIp - parseInt(savedCount, 10)
          )
        );
      }
      setSuggestedQuestions(shuffled);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  // Dynamically load Cloudflare Turnstile script once opened
  useEffect(() => {
    if (isOpen && !window.turnstile) {
      const existingScript = document.querySelector(
        'script[src*="challenges.cloudflare.com/turnstile"]'
      );
      if (!existingScript) {
        const script = document.createElement("script");
        script.src =
          "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.defer = true;
        document.body.appendChild(script);
      }
    }
  }, [isOpen]);

  // Render Turnstile widget when verification form is shown
  useEffect(() => {
    if (
      isOpen &&
      needsVerification &&
      !otpSent &&
      turnstileContainerRef.current
    ) {
      const checkTurnstileInterval = setInterval(() => {
        if (window.turnstile && turnstileContainerRef.current) {
          clearInterval(checkTurnstileInterval);
          try {
            turnstileContainerRef.current.innerHTML = "";
            window.turnstile.render(turnstileContainerRef.current, {
              sitekey:
                process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
                "1x00000000000000000000AA",
              theme: "light",
              callback: (tToken) => setTurnstileToken(tToken),
              "expired-callback": () => setTurnstileToken(null),
              "error-callback": () => setTurnstileToken(null),
            });
          } catch (e) {
            console.error("Turnstile render error:", e);
          }
        }
      }, 100);
      return () => clearInterval(checkTurnstileInterval);
    }
  }, [isOpen, needsVerification, otpSent]);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSendOtp = useCallback(
    async (e) => {
      if (e) e.preventDefault();
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/chat/otp/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, turnstileToken }),
        });
        const data = await res.json();
        if (res.ok) {
          setOtpSent(true);
        } else {
          setError(data.error || "Failed to send verification code.");
        }
      } catch {
        setError("Network error occurred. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    [email, turnstileToken]
  );

  const handleVerifyOtp = useCallback(
    async (e) => {
      if (e) e.preventDefault();
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/chat/otp/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, code: otpCode }),
        });
        const data = await res.json();
        if (res.ok && data.token) {
          localStorage.setItem("chat_session_token", data.token);
          localStorage.setItem("chat_user_email", email);
          setToken(data.token);
          setNeedsVerification(false);
          setOtpSent(false);
          const successContent =
            email.trim().toLowerCase() === CHAT_CONFIG.ownerEmail
              ? "Email verified. You now have unlimited questions."
              : `Email verified. You have unlocked ${CHAT_CONFIG.limits.authQueriesPerEmail} more questions.`;
          setMessages((prev) => [
            ...prev,
            { id: createMessageId(), role: "assistant", content: successContent },
          ]);
        } else {
          setError(data.error || "Verification failed.");
        }
      } catch {
        setError("Network error occurred. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    [email, otpCode]
  );

  const performSend = useCallback(
    async (userMessage) => {
      if (!userMessage.trim() || loading) return;

      setMessages((prev) => [
        ...prev,
        { id: createMessageId(), role: "user", content: userMessage },
      ]);

      const randomPhrase =
        CHAT_CONFIG.loadingPhrases[
          Math.floor(Math.random() * CHAT_CONFIG.loadingPhrases.length)
        ];
      setLoadingText(randomPhrase);

      setLoading(true);
      setError(null);

      try {
        const sessionId = localStorage.getItem("chat_session_id") || "";
        const headers = {
          "Content-Type": "application/json",
          "X-Session-ID": sessionId,
        };
        if (token) {
          headers["Authorization"] = `Bearer ${token}`;
        }

        const res = await fetch("/api/chat", {
          method: "POST",
          headers,
          body: JSON.stringify({ message: userMessage, sessionId }),
        });

        const data = await res.json();

        if (res.status === 401 || data.needsVerification) {
          setNeedsVerification(true);
          setMessages((prev) => [
            ...prev,
            {
              id: createMessageId(),
              role: "assistant",
              content: `You have reached the free question limit. Verify your email to unlock ${CHAT_CONFIG.limits.authQueriesPerEmail} more questions.`,
            },
          ]);
        } else if (res.status === 503) {
          setIsSystemPaused(true);
          setIsOpen(false);
        } else if (res.ok) {
          setMessages((prev) => [
            ...prev,
            { id: createMessageId(), role: "assistant", content: data.reply },
          ]);

          const shuffled = [...CHAT_CONFIG.questionPool]
            .filter((item) => item !== userMessage)
            .sort(() => 0.5 - Math.random());
          setSuggestedQuestions(shuffled.slice(0, 3));

          if (!token) {
            const currentCount =
              parseInt(localStorage.getItem("chat_free_count") || "0", 10) + 1;
            localStorage.setItem("chat_free_count", currentCount.toString());
            setQueriesLeft(
              Math.max(0, CHAT_CONFIG.limits.freeQueriesPerIp - currentCount)
            );
          }
        } else {
          setError(data.error || "Something went wrong.");
          setMessages((prev) => [
            ...prev,
            {
              id: createMessageId(),
              role: "assistant",
              content:
                data.error || "Unable to reply at the moment. Please try again.",
            },
          ]);
        }
      } catch {
        setError("Connection failure.");
        setMessages((prev) => [
          ...prev,
          {
            id: createMessageId(),
            role: "assistant",
            content: "Unable to connect right now. Please try again shortly.",
          },
        ]);
      } finally {
        setLoading(false);
      }
    },
    [token, loading]
  );

  const handleSendMessage = useCallback(
    async (e) => {
      if (e) e.preventDefault();
      if (!input.trim()) return;
      const msg = input.trim();
      setInput("");
      await performSend(msg);
    },
    [input, performSend]
  );

  const handleSelectSuggestedQuestion = useCallback(
    async (q) => {
      await performSend(q);
    },
    [performSend]
  );

  return {
    isOpen,
    setIsOpen,
    handleClose,
    isSystemPaused,
    email,
    setEmail,
    otpCode,
    setOtpCode,
    token,
    otpSent,
    setOtpSent,
    loading,
    error,
    messages,
    input,
    setInput,
    turnstileToken,
    needsVerification,
    setNeedsVerification,
    queriesLeft,
    loadingText,
    suggestedQuestions,
    messagesEndRef,
    turnstileContainerRef,
    widgetRef,
    toggleButtonRef,
    closeButtonRef,
    handleSendOtp,
    handleVerifyOtp,
    handleSendMessage,
    handleSelectSuggestedQuestion,
  };
}
