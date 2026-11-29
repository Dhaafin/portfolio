"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import AdminNotice from "@/components/organism/admin/shared/AdminNotice";
import {
  applyProposalToMarkdown,
  estimateReadingStats,
  extractHeadings,
  slugifyHeading,
} from "@/lib/markdown";
import MarkdownEditor from "./MarkdownEditor";
import ContentsOutline from "./molecules/ContentsOutline";
import CoWritePanel from "./molecules/CoWritePanel";
import WriteStudioHeader from "./molecules/WriteStudioHeader";

const DRAFT_SYNC_DEBOUNCE_MS = 2500;
const PROPOSAL_POLL_INTERVAL_MS = 3000;

function formatClockTime(date = new Date()) {
  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function WriteStudio({
  projectId,
  title,
  meta,
  backHref,
  backLabel = "Back",
  editHref,
  editLabel = "Edit details",
  initialValue = "",
  initialPendingProposals = [],
  onSave,
  onUploadImage,
  placeholder = "Begin writing…",
}) {
  const [content, setContent] = useState(initialValue || "");
  const [savedValue, setSavedValue] = useState(initialValue || "");
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);
  const [savedLabel, setSavedLabel] = useState("Saved");

  const hasCoWrite = Boolean(projectId);
  const [isCoWriteOpen, setIsCoWriteOpen] = useState(
    hasCoWrite && initialPendingProposals.length > 0
  );
  const [proposals, setProposals] = useState(initialPendingProposals);
  const [syncState, setSyncState] = useState("idle");
  const [lastSyncedLabel, setLastSyncedLabel] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [busyProposalId, setBusyProposalId] = useState(null);
  const [coWriteError, setCoWriteError] = useState(null);

  const editorContainerRef = useRef(null);
  const editorApiRef = useRef(null);
  const lastSyncedContentRef = useRef(null);

  const isDirty = content !== savedValue;
  const headings = extractHeadings(content);
  const stats = estimateReadingStats(content);

  const headerMeta = [
    meta,
    stats.minutes > 0 ? `${stats.minutes} min read` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  const fetchProposals = useCallback(
    async ({ signal, manual = false } = {}) => {
      if (!projectId) return;
      if (manual) {
        setIsRefreshing(true);
      }

      try {
        const res = await fetch(`/api/admin/writing/${projectId}`, {
          method: "GET",
          cache: "no-store",
          signal,
        });

        if (!res.ok) {
          throw new Error(`Status ${res.status}`);
        }

        const data = await res.json();
        setProposals(Array.isArray(data.proposals) ? data.proposals : []);
        setCoWriteError(null);
      } catch (err) {
        if (err?.name === "AbortError") return;
        if (manual) {
          setCoWriteError("Could not refresh agent proposals.");
        }
      } finally {
        if (manual) {
          setIsRefreshing(false);
        }
      }
    },
    [projectId]
  );

  const syncWorkingDraft = useCallback(
    async (draftContent, { signal } = {}) => {
      if (!projectId) return;
      setSyncState("syncing");

      try {
        const res = await fetch(`/api/admin/writing/${projectId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ content: draftContent }),
          signal,
        });

        if (!res.ok) {
          throw new Error(`Status ${res.status}`);
        }

        lastSyncedContentRef.current = draftContent;
        setSyncState("synced");
        setLastSyncedLabel(formatClockTime());
      } catch (err) {
        if (err?.name === "AbortError") return;
        setSyncState("error");
      }
    },
    [projectId]
  );

  const handleSave = useCallback(async () => {
    if (!onSave || isSaving || !isDirty) return;

    setIsSaving(true);
    setSaveError(null);

    try {
      const result = await onSave(content);
      if (result?.error) {
        setSaveError(result.error);
      } else {
        setSavedValue(content);
        lastSyncedContentRef.current = content;
        setSavedLabel(`Saved at ${formatClockTime()}`);
      }
    } catch (err) {
      console.error("WriteStudio save error:", err);
      setSaveError("Failed to save changes. Please try again.");
    } finally {
      setIsSaving(false);
    }
  }, [content, isDirty, isSaving, onSave]);

  // Support Ctrl+S / Cmd+S shortcut
  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
        event.preventDefault();
        handleSave();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleSave]);

  // Warn before closing tab with unsaved edits
  useEffect(() => {
    if (!isDirty) return;
    const handleBeforeUnload = (event) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isDirty]);

  // Debounced working-draft sync when Co-write is open
  useEffect(() => {
    if (!hasCoWrite || !isCoWriteOpen) return;
    if (lastSyncedContentRef.current === content) return;

    const controller = new AbortController();
    const delay =
      lastSyncedContentRef.current === null ? 150 : DRAFT_SYNC_DEBOUNCE_MS;

    const timer = setTimeout(() => {
      syncWorkingDraft(content, { signal: controller.signal });
    }, delay);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [content, hasCoWrite, isCoWriteOpen, syncWorkingDraft]);

  // Quiet background polling for MCP proposals while Co-write is active & tab is visible
  useEffect(() => {
    if (!hasCoWrite || !isCoWriteOpen) return;

    let activeController = new AbortController();
    fetchProposals({ signal: activeController.signal });

    const interval = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      activeController.abort();
      activeController = new AbortController();
      fetchProposals({ signal: activeController.signal });
    }, PROPOSAL_POLL_INTERVAL_MS);

    const handleVisibilityChange = () => {
      if (document.visibilityState !== "visible") return;
      activeController.abort();
      activeController = new AbortController();
      fetchProposals({ signal: activeController.signal });
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      activeController.abort();
    };
  }, [fetchProposals, hasCoWrite, isCoWriteOpen]);

  const handleSelectHeading = (_heading, index) => {
    const container = editorContainerRef.current;
    if (!container) return;
    const headingElements = container.querySelectorAll("h2, h3");
    const target = headingElements[index];
    target?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleJumpToHeading = (targetHeading) => {
    const container = editorContainerRef.current;
    if (!container || !targetHeading) return;

    const normalized = targetHeading.trim().toLowerCase();
    if (normalized === "intro") {
      container.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const slugTarget = slugifyHeading(targetHeading);
    const matchIndex = headings.findIndex(
      (h) =>
        h.text.toLowerCase() === normalized ||
        h.id === slugTarget ||
        slugifyHeading(h.text) === slugTarget
    );

    if (matchIndex >= 0) {
      handleSelectHeading(headings[matchIndex], matchIndex);
    }
  };

  const resolveProposalStatus = async (proposalId, status) => {
    const res = await fetch(
      `/api/admin/writing/${projectId}/proposals/${proposalId}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      }
    );

    if (!res.ok) {
      throw new Error(`Status ${res.status}`);
    }
  };

  const handleApplyProposal = async (proposal) => {
    if (!projectId) return;
    setCoWriteError(null);

    const result = applyProposalToMarkdown(content, proposal);
    if (!result.ok) {
      setCoWriteError(result.error);
      return;
    }

    setBusyProposalId(proposal.id);
    try {
      await resolveProposalStatus(proposal.id, "applied");
      editorApiRef.current?.setMarkdown(result.markdown);
      setContent(result.markdown);
      setProposals((prev) => prev.filter((item) => item.id !== proposal.id));
    } catch {
      setCoWriteError("Failed to mark proposal as applied. Please try again.");
    } finally {
      setBusyProposalId(null);
    }
  };

  const handleDismissProposal = async (proposal) => {
    if (!projectId) return;
    setCoWriteError(null);
    setBusyProposalId(proposal.id);

    try {
      await resolveProposalStatus(proposal.id, "dismissed");
      setProposals((prev) => prev.filter((item) => item.id !== proposal.id));
    } catch {
      setCoWriteError("Failed to dismiss proposal. Please try again.");
    } finally {
      setBusyProposalId(null);
    }
  };

  const handleToggleCoWrite = () => {
    setCoWriteError(null);
    setIsCoWriteOpen((prev) => !prev);
  };

  return (
    <div className="flex flex-col gap-xl">
      <WriteStudioHeader
        title={title}
        meta={headerMeta}
        backHref={backHref}
        backLabel={backLabel}
        editHref={editHref}
        editLabel={editLabel}
        isDirty={isDirty}
        isSaving={isSaving}
        savedLabel={savedLabel}
        onSave={handleSave}
        showCoWriteToggle={hasCoWrite}
        isCoWriteOpen={isCoWriteOpen}
        pendingProposalCount={proposals.length}
        onToggleCoWrite={handleToggleCoWrite}
      />

      {saveError && <AdminNotice tone="error">{saveError}</AdminNotice>}
      {coWriteError && <AdminNotice tone="error">{coWriteError}</AdminNotice>}

      <div
        className={[
          "grid grid-cols-1 gap-xl items-start",
          isCoWriteOpen ? "lg:grid-cols-[1fr_320px]" : "lg:grid-cols-[180px_1fr]",
        ].join(" ")}
      >
        {!isCoWriteOpen && (
          <ContentsOutline
            headings={headings}
            onSelectHeading={handleSelectHeading}
          />
        )}

        <div className="min-w-0">
          <MarkdownEditor
            value={content}
            onChange={setContent}
            onUploadImage={onUploadImage}
            placeholder={placeholder}
            minHeightClass="min-h-[60vh]"
            editorContainerRef={editorContainerRef}
            editorApiRef={editorApiRef}
          />
        </div>

        {isCoWriteOpen && (
          <CoWritePanel
            projectId={projectId}
            proposals={proposals}
            syncState={syncState}
            lastSyncedLabel={lastSyncedLabel}
            isRefreshing={isRefreshing}
            busyProposalId={busyProposalId}
            onRefresh={() => fetchProposals({ manual: true })}
            onApplyProposal={handleApplyProposal}
            onDismissProposal={handleDismissProposal}
            onJumpToHeading={handleJumpToHeading}
            onClose={() => setIsCoWriteOpen(false)}
          />
        )}
      </div>
    </div>
  );
}
