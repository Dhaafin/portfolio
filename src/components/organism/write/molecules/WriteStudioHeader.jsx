"use client";

import Text from "@/components/atoms/Text";
import Button from "@/components/atoms/Button";
import Spinner from "@/components/atoms/Spinner";

export default function WriteStudioHeader({
  title,
  meta,
  backHref,
  backLabel = "Back",
  editHref,
  editLabel = "Edit details",
  isDirty,
  isSaving,
  savedLabel,
  onSave,
  showCoWriteToggle = false,
  isCoWriteOpen = false,
  pendingProposalCount = 0,
  onToggleCoWrite,
}) {
  return (
    <header className="pb-lg border-b border-light-outline-variant flex flex-col gap-md">
      <div className="flex flex-wrap items-baseline justify-between gap-md">
        {backHref && (
          <Button
            href={backHref}
            variant="tertiary"
            tone="light"
            size="sm"
            className="gap-xs"
          >
            <span aria-hidden="true">←</span>
            <span>{backLabel}</span>
          </Button>
        )}

        {editHref && (
          <Button
            href={editHref}
            variant="link-muted"
            tone="light"
            className="font-label text-body-sm"
          >
            {editLabel}
          </Button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md">
        <div className="flex flex-col gap-xs min-w-0">
          <Text as="h1" variant="headline-md" tone="light">
            {title}
          </Text>
          {meta && (
            <Text as="p" variant="body-sm" tone="light-muted" tabular>
              {meta}
            </Text>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-md shrink-0">
          <Text
            as="span"
            variant="body-sm"
            tone="light-muted"
            className={isDirty ? "italic" : ""}
          >
            {isSaving
              ? "Saving…"
              : isDirty
                ? "Unsaved changes"
                : savedLabel || "Saved"}
          </Text>

          {showCoWriteToggle && (
            <Button
              type="button"
              variant={isCoWriteOpen ? "solid" : "outline"}
              tone="light"
              size="sm"
              onClick={onToggleCoWrite}
              aria-pressed={isCoWriteOpen}
            >
              {pendingProposalCount > 0
                ? `Co-write (${pendingProposalCount})`
                : isCoWriteOpen
                  ? "Co-write · On"
                  : "Co-write"}
            </Button>
          )}

          <Button
            type="button"
            variant="solid"
            tone="light"
            size="sm"
            onClick={onSave}
            disabled={isSaving || !isDirty}
            className="gap-xs"
          >
            {isSaving ? (
              <>
                <Spinner size="xs" tone="dark" />
                <span>Saving</span>
              </>
            ) : (
              "Save"
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
