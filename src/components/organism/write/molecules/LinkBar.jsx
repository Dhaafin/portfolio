"use client";

import { useState } from "react";
import Button from "@/components/atoms/Button";

export default function LinkBar({ initialUrl = "", onApply, onRemove, onClose }) {
  const [url, setUrl] = useState(initialUrl);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = url.trim();
    if (!trimmed) {
      onRemove();
      return;
    }
    const normalized = /^https?:\/\/|^mailto:|^\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    onApply(normalized);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border-b border-light-outline-variant bg-light-surface-container-low px-md py-sm flex flex-wrap items-center gap-sm"
    >
      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            onClose();
          }
        }}
        placeholder="https://example.com"
        aria-label="Link URL"
        autoFocus
        className="flex-1 min-w-[200px] h-9 bg-light-surface border border-light-outline-variant focus:border-light-on-surface rounded-none px-sm font-body text-body-sm text-light-on-surface placeholder:text-light-muted/70 outline-none"
      />
      <Button type="submit" variant="solid" tone="light" size="sm">
        Apply
      </Button>
      {initialUrl && (
        <Button
          type="button"
          variant="tertiary"
          tone="danger"
          size="sm"
          onClick={onRemove}
        >
          Remove
        </Button>
      )}
      <Button
        type="button"
        variant="tertiary"
        tone="light"
        size="sm"
        onClick={onClose}
      >
        Cancel
      </Button>
    </form>
  );
}
