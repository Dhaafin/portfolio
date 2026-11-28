"use client";

import Text from "@/components/atoms/Text";

export default function ContentsOutline({ headings = [], onSelectHeading }) {
  return (
    <aside
      aria-label="Table of contents"
      className="lg:sticky lg:top-lg flex flex-col gap-md"
    >
      <Text as="span" variant="body-sm" tone="light-muted">
        Contents
      </Text>

      {headings.length === 0 ? (
        <div className="border-l border-light-outline-variant pl-md">
          <Text as="p" variant="body-sm" tone="light-muted">
            Add a Heading 2 to build the outline.
          </Text>
        </div>
      ) : (
        <nav className="flex flex-col gap-sm border-l border-light-outline-variant pl-md">
          {headings.map((heading, idx) => (
            <button
              key={heading.id}
              type="button"
              onClick={() => onSelectHeading?.(heading, idx)}
              className={[
                "text-left font-body text-body-sm text-light-muted hover:text-light-on-surface hover:underline decoration-light-outline underline-offset-4 transition-colors duration-150 ease-link-hover focus-visible:outline focus-visible:outline-1 focus-visible:outline-light-on-surface rounded-xs cursor-pointer",
                heading.level === 3 ? "pl-sm" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {heading.text}
            </button>
          ))}
        </nav>
      )}
    </aside>
  );
}
