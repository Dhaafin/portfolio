"use client";

import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import ChatHeader from "./molecules/ChatHeader";
import ChatBubble from "./molecules/ChatBubble";
import SuggestedQuestions from "./molecules/SuggestedQuestions";
import OtpGate from "./molecules/OtpGate";
import ChatInput from "./molecules/ChatInput";
import Spinner from "@/components/atoms/Spinner";
import Text from "@/components/atoms/Text";
import useChatbot from "./useChatbot";

const emptySubscribe = () => () => {};

export default function ChatbotWidget() {
  const pathname = usePathname();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const {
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
  } = useChatbot();

  // Hide on admin routes
  if (pathname?.startsWith("/admin")) return null;

  const handleOpen = () => {
    if (isSystemPaused) return;
    setIsOpen(true);
  };

  return (
    <>
      {/* Marginalia Trigger Tab */}
      {!isOpen && (
        <div className="fixed bottom-lg right-lg z-[100]">
          <button
            ref={toggleButtonRef}
            type="button"
            onClick={handleOpen}
            disabled={isSystemPaused}
            aria-expanded={isOpen}
            aria-controls="marginalia-qa-sheet"
            title={
              isSystemPaused
                ? "Assistant is temporarily offline"
                : "Ask a question"
            }
            className={
              isSystemPaused
                ? "inline-flex items-center gap-sm h-10 px-md rounded-none border border-light-outline-variant bg-light-surface text-light-muted font-label text-label-md cursor-not-allowed"
                : "inline-flex items-center gap-sm h-10 px-md rounded-none border border-dark-outline-variant bg-dark-surface text-dark-on-surface hover:border-dark-outline font-label text-label-md transition-colors duration-150 ease-link-hover focus-visible:outline focus-visible:outline-1 focus-visible:outline-dark-on-surface cursor-pointer"
            }
          >
            <span
              aria-hidden="true"
              className={
                isSystemPaused
                  ? "font-display italic text-light-muted"
                  : "font-display italic text-dark-muted"
              }
            >
              §
            </span>
            <span>{isSystemPaused ? "Offline" : "Ask"}</span>
          </button>
        </div>
      )}

      {/* Marginalia Side-Sheet Portal */}
      {isClient &&
        createPortal(
          <AnimatePresence>
            {isOpen && !isSystemPaused && (
              <>
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
                  onClick={handleClose}
                  className="fixed inset-0 z-[99] bg-dark-surface/25"
                />

                <motion.aside
                  id="marginalia-qa-sheet"
                  ref={widgetRef}
                  role="dialog"
                  aria-modal="true"
                  aria-label="Ask a question"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 24 }}
                  transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
                  className="fixed inset-y-0 right-0 z-[100] w-full sm:w-[420px] h-dvh bg-light-surface text-light-on-surface border-l border-light-outline flex flex-col"
                >
                  <ChatHeader
                    token={token}
                    queriesLeft={queriesLeft}
                    onClose={handleClose}
                    closeButtonRef={closeButtonRef}
                  />

                  <div className="relative flex-1 min-h-0 flex flex-col">
                    <div
                      className="flex-1 overflow-y-auto px-lg py-lg flex flex-col gap-lg"
                      data-lenis-prevent
                    >
                      <div className="flex flex-col divide-y divide-light-outline-variant">
                        {messages.map((msg) => (
                          <ChatBubble key={msg.id} msg={msg} />
                        ))}
                      </div>

                      {!loading &&
                        !needsVerification &&
                        messages.length > 0 &&
                        messages[messages.length - 1].role === "assistant" && (
                          <SuggestedQuestions
                            suggestedQuestions={suggestedQuestions}
                            onSelect={handleSelectSuggestedQuestion}
                            loading={loading}
                          />
                        )}

                      {loading && !needsVerification && (
                        <div className="flex items-center gap-sm pt-md border-t border-light-outline-variant shrink-0">
                          <Spinner size="xs" tone="light" />
                          <Text as="span" variant="body-sm" tone="light-muted">
                            {loadingText}
                          </Text>
                        </div>
                      )}

                      <div ref={messagesEndRef} />
                    </div>

                    {needsVerification && (
                      <OtpGate
                        loading={loading}
                        error={error}
                        otpSent={otpSent}
                        email={email}
                        setEmail={setEmail}
                        otpCode={otpCode}
                        setOtpCode={setOtpCode}
                        handleSendOtp={handleSendOtp}
                        handleVerifyOtp={handleVerifyOtp}
                        setNeedsVerification={setNeedsVerification}
                        setOtpSent={setOtpSent}
                        turnstileContainerRef={turnstileContainerRef}
                        turnstileToken={turnstileToken}
                        hasTurnstileKey={
                          !!process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
                        }
                      />
                    )}
                  </div>

                  <ChatInput
                    loading={loading}
                    needsVerification={needsVerification}
                    input={input}
                    setInput={setInput}
                    onSubmit={handleSendMessage}
                  />
                </motion.aside>
              </>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
