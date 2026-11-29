"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Text from "@/components/atoms/Text";
import Button from "@/components/atoms/Button";
import Spinner from "@/components/atoms/Spinner";

const KIND_LABELS = {
  note: "Editorial note",
  replace_section: "Replace section",
  insert_after_heading: "Insert after",
  append_section: "Append section",
  replace_draft: "Replace full draft",
};

function formatShortTime(isoString) {
  if (!isoString) return null;
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function ProposalPreview({ markdown }) {
  return (
    <div className="border border-light-outline-variant bg-light-surface-container-low p-md text-body-sm text-light-on-surface leading-relaxed [&_h2]:font-headline [&_h2]:text-body-md [&_h2]:font-medium [&_h2]:mt-sm [&_h2]:mb-xs [&_h2:first-child]:mt-0 [&_h3]:font-headline [&_h3]:text-body-sm [&_h3]:font-medium [&_h3]:mt-sm [&_h3]:mb-xs [&_h3:first-child]:mt-0 [&_p]:mb-sm [&_p:last-child]:mb-0 [&_ul]:list-disc [&_ul]:pl-md [&_ul]:mb-sm [&_ol]:list-decimal [&_ol]:pl-md [&_ol]:mb-sm [&_code]:font-mono [&_code]:text-[12.5px] [&_pre]:overflow-x-auto [&_pre]:border [&_pre]:border-light-outline-variant [&_pre]:bg-light-surface [&_pre]:p-sm [&_pre]:my-sm">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
    </div>
  );
}

function ProposalCard({
  proposal,
  isBusy,
  defaultExpanded,
  onApply,
  onDismiss,
  onJumpToHeading,
}) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const isNote = proposal.kind === "note";
  const kindLabel = KIND_LABELS[proposal.kind] || "Proposal";
  const timestamp = formatShortTime(proposal.created_at);

  return (
    <article className="pb-lg border-b border-light-outline-variant last:border-b-0 flex flex-col gap-sm">
      <div className="flex flex-wrap items-baseline justify-between gap-xs">
        <div className="flex flex-wrap items-baseline gap-xs min-w-0">
          <Text as="span" variant="body-sm" tone="light-muted">
            {kindLabel}
          </Text>

          {proposal.target_heading && (
            <>
              <Text as="span" variant="body-sm" tone="light-muted">
                ·
              </Text>
              <button
                type="button"
                onClick={() => onJumpToHeading?.(proposal.target_heading)}
                className="text-left font-body text-body-sm text-light-on-surface underline decoration-light-outline underline-offset-4 hover:decoration-light-on-surface transition-colors duration-150 focus-visible:outline focus-visible:outline-1 focus-visible:outline-light-on-surface rounded-xs cursor-pointer"
              >
                {proposal.target_heading}
              </button>
            </>
          )}
        </div>

        {timestamp && (
          <Text as="span" variant="body-sm" tone="light-muted" tabular>
            {timestamp}
          </Text>
        )}
      </div>

      <Text
        as="h3"
        variant="body-md"
        tone="light"
        className="font-medium leading-snug"
      >
        {proposal.title}
      </Text>

      <div className="text-body-sm text-light-muted leading-relaxed [&_p]:mb-xs [&_p:last-child]:mb-0 [&_ul]:list-disc [&_ul]:pl-md [&_ul]:mb-xs [&_code]:font-mono [&_code]:text-[12.5px] [&_strong]:font-medium [&_strong]:text-light-on-surface">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {proposal.rationale}
        </ReactMarkdown>
      </div>

      {!isNote && proposal.proposed_markdown && (
        <div className="flex flex-col gap-xs pt-xs">
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            className="self-start font-label text-body-sm text-light-muted hover:text-light-on-surface underline decoration-light-outline underline-offset-4 transition-colors duration-150 focus-visible:outline focus-visible:outline-1 focus-visible:outline-light-on-surface rounded-xs cursor-pointer"
          >
            {isExpanded ? "Hide proposed text" : "Preview proposed text"}
          </button>

          {isExpanded && (
            <ProposalPreview markdown={proposal.proposed_markdown} />
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-md pt-xs">
        {!isNote ? (
          <>
            <Button
              type="button"
              variant="solid"
              tone="light"
              size="sm"
              disabled={isBusy}
              onClick={() => onApply?.(proposal)}
              className="gap-xs"
            >
              {isBusy ? (
                <>
                  <Spinner size="xs" tone="dark" />
                  <span>Applying</span>
                </>
              ) : (
                "Apply to draft"
              )}
            </Button>

            <Button
              type="button"
              variant="tertiary"
              tone="light"
              size="sm"
              disabled={isBusy}
              onClick={() => onDismiss?.(proposal)}
            >
              Dismiss
            </Button>
          </>
        ) : (
          <Button
            type="button"
            variant="tertiary"
            tone="light"
            size="sm"
            disabled={isBusy}
            onClick={() => onDismiss?.(proposal)}
          >
            {isBusy ? "Updating…" : "Mark read"}
          </Button>
        )}
      </div>
    </article>
  );
}

export default function CoWritePanel({
  projectId,
  proposals = [],
  syncState = "idle",
  lastSyncedLabel = null,
  isRefreshing = false,
  busyProposalId = null,
  onRefresh,
  onApplyProposal,
  onDismissProposal,
  onJumpToHeading,
  onClose,
}) {
  const [copiedId, setCopiedId] = useState(false);

  const handleCopyProjectId = async () => {
    if (!projectId || typeof navigator === "undefined") return;
    try {
      await navigator.clipboard.writeText(projectId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 1800);
    } catch {
      // Clipboard unavailable in insecure context
    }
  };

  const statusText =
    syncState === "syncing"
      ? "Syncing draft…"
      : syncState === "error"
        ? "Sync interrupted"
        : lastSyncedLabel
          ? `Listening · Synced ${lastSyncedLabel}`
          : "Listening for MCP proposals";

  return (
    <aside
      aria-label="Co-write agent proposals"
      data-lenis-prevent
      className="border-t border-light-outline-variant pt-lg lg:border-t-0 lg:border-l lg:pt-0 lg:pl-lg lg:sticky lg:top-lg lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto flex flex-col gap-lg"
    >
      <div className="flex flex-col gap-xs pb-md border-b border-light-outline-variant">
        <div className="flex items-baseline justify-between gap-sm">
          <Text as="h2" variant="headline-sm" tone="light">
            Co-write
          </Text>

          <div className="flex items-center gap-md">
            <Button
              type="button"
              variant="link-muted"
              tone="light"
              disabled={isRefreshing}
              onClick={onRefresh}
              className="font-label text-body-sm"
            >
              {isRefreshing ? "Checking…" : "Refresh"}
            </Button>

            {onClose && (
              <Button
                type="button"
                variant="link-muted"
                tone="light"
                onClick={onClose}
                className="font-label text-body-sm"
              >
                Close
              </Button>
            )}
          </div>
        </div>

        <Text as="p" variant="body-sm" tone="light-muted" tabular>
          {statusText}
        </Text>
      </div>

      {proposals.length === 0 ? (
        <div className="border border-light-outline-variant bg-light-surface-container-low p-md flex flex-col gap-sm">
          <Text as="p" variant="body-sm" tone="light">
            No pending notes or proposals yet.
          </Text>
          <Text as="p" variant="body-sm" tone="light-muted">
            Ask your local agent to read this draft and propose ideas or section
            revisions. Incoming items appear here automatically.
          </Text>

          {projectId && (
            <div className="pt-xs flex items-center justify-between gap-sm border-t border-light-outline-variant">
              <code className="font-mono text-[12px] text-light-muted truncate">
                {projectId}
              </code>
              <Button
                type="button"
                variant="link-muted"
                tone="light"
                onClick={handleCopyProjectId}
                className="font-label text-body-sm shrink-0"
              >
                {copiedId ? "Copied" : "Copy ID"}
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-lg">
          {proposals.map((proposal, index) => (
            <ProposalCard
              key={proposal.id}
              proposal={proposal}
              isBusy={busyProposalId === proposal.id}
              defaultExpanded={index === 0 || proposals.length <= 2}
              onApply={onApplyProposal}
              onDismiss={onDismissProposal}
              onJumpToHeading={onJumpToHeading}
            />
          ))}
        </div>
      )}
    </aside>
  );
}
