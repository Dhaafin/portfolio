"use client";

import Text from "@/components/atoms/Text";
import Button from "@/components/atoms/Button";

export default function ChatHeader({
  token,
  queriesLeft,
  onClose,
  closeButtonRef,
}) {
  return (
    <header className="px-lg pt-lg pb-md border-b border-light-outline-variant flex items-baseline justify-between gap-md shrink-0 bg-light-surface">
      <div className="flex items-baseline gap-sm min-w-0">
        <span
          aria-hidden="true"
          className="font-display italic text-headline-sm text-light-muted"
        >
          §
        </span>
        <Text as="h2" variant="headline-sm" tone="light">
          Ask a question
        </Text>
      </div>

      <div className="flex items-baseline gap-md shrink-0">
        {!token && (
          <Text as="span" variant="body-sm" tone="light-muted" tabular>
            {queriesLeft} free left
          </Text>
        )}
        <Button
          ref={closeButtonRef}
          variant="tertiary"
          tone="light"
          size="sm"
          onClick={onClose}
          aria-label="Close Q&A drawer"
        >
          Close
        </Button>
      </div>
    </header>
  );
}
