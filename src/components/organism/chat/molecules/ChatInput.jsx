"use client";

import Button from "@/components/atoms/Button";

export default function ChatInput({
  loading,
  needsVerification,
  input,
  setInput,
  onSubmit,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || loading || needsVerification) return;
    onSubmit(e);
  };

  return (
    <div className="px-lg py-md border-t border-light-outline-variant bg-light-surface shrink-0">
      <form onSubmit={handleSubmit} className="flex items-stretch gap-sm">
        <input
          type="text"
          disabled={loading || needsVerification}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            needsVerification ? "Verification required…" : "Ask a question…"
          }
          aria-label="Ask a question"
          className="flex-1 min-w-0 h-10 bg-light-surface border border-light-outline-variant focus:border-light-on-surface rounded-none px-md font-body text-body-md text-light-on-surface placeholder:text-light-muted/70 outline-none transition-colors duration-150 ease-link-hover disabled:opacity-50"
        />
        <Button
          type="submit"
          variant="solid"
          tone="light"
          size="sm"
          disabled={loading || !input.trim() || needsVerification}
          className="h-10 shrink-0"
        >
          Send
        </Button>
      </form>
    </div>
  );
}
