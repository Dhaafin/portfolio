"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import AdminNotice from "@/components/organism/admin/shared/AdminNotice";
import { extractHeadings, estimateReadingStats } from "@/lib/markdown";
import MarkdownEditor from "./MarkdownEditor";
import ContentsOutline from "./molecules/ContentsOutline";
import WriteStudioHeader from "./molecules/WriteStudioHeader";

export default function WriteStudio({
  title,
  meta,
  backHref,
  backLabel = "Back",
  editHref,
  editLabel = "Edit details",
  initialValue = "",
  onSave,
  onUploadImage,
  placeholder = "Begin writing…",
}) {
  const [content, setContent] = useState(initialValue || "");
  const [savedValue, setSavedValue] = useState(initialValue || "");
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);
  const [savedLabel, setSavedLabel] = useState("Saved");
  const editorContainerRef = useRef(null);

  const isDirty = content !== savedValue;
  const headings = extractHeadings(content);
  const stats = estimateReadingStats(content);

  const headerMeta = [
    meta,
    stats.minutes > 0 ? `${stats.minutes} min read` : null,
  ]
    .filter(Boolean)
    .join(" · ");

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
        const now = new Date();
        const time = now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });
        setSavedLabel(`Saved at ${time}`);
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

  const handleSelectHeading = (_heading, index) => {
    const container = editorContainerRef.current;
    if (!container) return;
    const headingElements = container.querySelectorAll("h2, h3");
    const target = headingElements[index];
    target?.scrollIntoView({ behavior: "smooth", block: "center" });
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
      />

      {saveError && <AdminNotice tone="error">{saveError}</AdminNotice>}

      <div className="grid grid-cols-1 lg:grid-cols-[180px_1fr] gap-xl items-start">
        <ContentsOutline
          headings={headings}
          onSelectHeading={handleSelectHeading}
        />

        <div className="min-w-0">
          <MarkdownEditor
            value={content}
            onChange={setContent}
            onUploadImage={onUploadImage}
            placeholder={placeholder}
            minHeightClass="min-h-[60vh]"
            editorContainerRef={editorContainerRef}
          />
        </div>
      </div>
    </div>
  );
}
