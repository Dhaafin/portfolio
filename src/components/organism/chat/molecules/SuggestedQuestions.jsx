"use client";

import Text from "@/components/atoms/Text";

export default function SuggestedQuestions({
  suggestedQuestions,
  onSelect,
  loading,
}) {
  if (!suggestedQuestions || suggestedQuestions.length === 0) return null;

  return (
    <div className="pt-sm flex flex-col gap-sm shrink-0">
      <Text as="p" variant="body-sm" tone="light-muted">
        Suggested
      </Text>

      <div className="border-t border-b border-light-outline-variant divide-y divide-light-outline-variant">
        {suggestedQuestions.map((q, idx) => (
          <button
            key={q}
            type="button"
            onClick={() => onSelect(q)}
            disabled={loading}
            className="group w-full text-left py-sm px-xs flex items-baseline justify-between gap-md transition-colors duration-150 ease-link-hover hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-1 focus-visible:outline-light-on-surface rounded-xs cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <span className="flex items-baseline gap-md min-w-0">
              <Text
                as="span"
                variant="body-sm"
                tone="light-muted"
                tabular
                className="shrink-0"
              >
                {String(idx + 1).padStart(2, "0")}
              </Text>
              <Text
                as="span"
                variant="body-md"
                tone="light"
                className="group-hover:underline underline-offset-4 decoration-light-outline"
              >
                {q}
              </Text>
            </span>
            <span
              aria-hidden="true"
              className="text-body-sm text-light-muted group-hover:text-light-on-surface transition-colors duration-150 shrink-0"
            >
              →
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
