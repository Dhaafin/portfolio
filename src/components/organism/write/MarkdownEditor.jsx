"use client";

import { useImperativeHandle, useRef, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import { Markdown } from "@tiptap/markdown";
import Text from "@/components/atoms/Text";
import { estimateReadingStats } from "@/lib/markdown";
import EditorToolbar from "./molecules/EditorToolbar";
import EditorBubbleMenu from "./molecules/EditorBubbleMenu";
import LinkBar from "./molecules/LinkBar";

export default function MarkdownEditor({
  id,
  value = "",
  onChange,
  onUploadImage,
  label,
  hint,
  error,
  placeholder = "Begin writing…",
  minHeightClass = "min-h-[280px]",
  headerAction,
  editorContainerRef,
  editorApiRef,
}) {
  const [mode, setMode] = useState("visual");
  const [sourceDraft, setSourceDraft] = useState(value || "");
  const [isLinkBarOpen, setIsLinkBarOpen] = useState(false);
  const [linkBarInitialUrl, setLinkBarInitialUrl] = useState("");
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [uploadError, setUploadError] = useState(null);
  const fileInputRef = useRef(null);

  const editor = useEditor({
    immediatelyRender: false,
    shouldRerenderOnTransaction: true,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: {
          openOnClick: false,
          autolink: true,
        },
      }),
      Image.configure({
        inline: false,
      }),
      Placeholder.configure({
        placeholder,
      }),
      Markdown,
    ],
    content: value || "",
    contentType: "markdown",
    editorProps: {
      attributes: {
        ...(id ? { id } : {}),
        class: `prose-content outline-none max-w-prose ${minHeightClass}`,
      },
    },
    onUpdate: ({ editor: instance }) => {
      const nextMarkdown = instance.getMarkdown();
      setSourceDraft(nextMarkdown);
      onChange?.(nextMarkdown);
    },
  });

  useImperativeHandle(
    editorApiRef,
    () => ({
      setMarkdown(nextMarkdown) {
        const normalized = nextMarkdown || "";
        setSourceDraft(normalized);
        if (editor) {
          editor.commands.setContent(normalized, {
            contentType: "markdown",
            emitUpdate: false,
          });
        }
      },
    }),
    [editor]
  );

  const currentMarkdown = mode === "source" ? sourceDraft : value || sourceDraft;
  const stats = estimateReadingStats(currentMarkdown);

  const handleToggleMode = () => {
    setIsLinkBarOpen(false);
    if (mode === "visual") {
      const md = editor ? editor.getMarkdown() : value || "";
      setSourceDraft(md);
      setMode("source");
      return;
    }

    if (editor) {
      editor.commands.setContent(sourceDraft || "", {
        contentType: "markdown",
      });
    }
    onChange?.(sourceDraft);
    setMode("visual");
  };

  const handleSourceChange = (e) => {
    const next = e.target.value;
    setSourceDraft(next);
    onChange?.(next);
  };

  const handleOpenLinkBar = () => {
    if (!editor || mode === "source") return;
    const existingHref = editor.getAttributes("link").href || "";
    setLinkBarInitialUrl(existingHref);
    setIsLinkBarOpen(true);
  };

  const handleApplyLink = (href) => {
    if (!editor) return;
    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href })
      .run();
    setIsLinkBarOpen(false);
  };

  const handleRemoveLink = () => {
    if (!editor) return;
    editor.chain().focus().extendMarkRange("link").unsetLink().run();
    setIsLinkBarOpen(false);
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !onUploadImage || !editor) return;

    try {
      setIsUploadingImage(true);
      setUploadError(null);
      const formData = new FormData();
      formData.append("file", file);

      const url = await onUploadImage(formData);
      if (url) {
        const alt = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
        editor.chain().focus().setImage({ src: url, alt }).run();
      }
    } catch (err) {
      console.error("Inline image upload error:", err);
      setUploadError("Failed to upload image. Please try again.");
    } finally {
      setIsUploadingImage(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const displayError = uploadError || error;

  return (
    <div className="flex flex-col gap-sm">
      {(label || headerAction) && (
        <div className="flex flex-wrap items-baseline justify-between gap-sm">
          {label && (
            <Text as="label" htmlFor={id} variant="body-sm" tone="light-muted">
              {label}
            </Text>
          )}
          {headerAction}
        </div>
      )}

      <div
        className={[
          "border bg-light-surface rounded-none transition-colors duration-150",
          displayError
            ? "border-[#8B2626]"
            : "border-light-outline-variant focus-within:border-light-on-surface",
        ].join(" ")}
      >
        <EditorToolbar
          editor={editor}
          mode={mode}
          onToggleMode={handleToggleMode}
          onOpenLinkBar={handleOpenLinkBar}
          isLinkBarOpen={isLinkBarOpen}
          hasImageUpload={Boolean(onUploadImage)}
          isUploadingImage={isUploadingImage}
          onTriggerImageUpload={() => fileInputRef.current?.click()}
          stats={stats}
        />

        {isLinkBarOpen && mode === "visual" && (
          <LinkBar
            key={linkBarInitialUrl}
            initialUrl={linkBarInitialUrl}
            onApply={handleApplyLink}
            onRemove={handleRemoveLink}
            onClose={() => setIsLinkBarOpen(false)}
          />
        )}

        {mode === "visual" ? (
          <div
            ref={editorContainerRef}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                editor?.commands.focus("end");
              }
            }}
            data-lenis-prevent
            className="px-lg py-lg cursor-text"
          >
            <EditorBubbleMenu
              editor={editor}
              onOpenLinkBar={handleOpenLinkBar}
            />
            <EditorContent editor={editor} />
          </div>
        ) : (
          <textarea
            value={sourceDraft}
            onChange={handleSourceChange}
            placeholder={placeholder}
            aria-label="Markdown source"
            data-lenis-prevent
            className={`w-full px-lg py-lg bg-light-surface text-light-on-surface font-mono text-[13.5px] leading-relaxed outline-none resize-y rounded-none ${minHeightClass}`}
          />
        )}
      </div>

      {onUploadImage && (
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
      )}

      {hint && !displayError && (
        <Text as="p" variant="body-sm" tone="light-muted">
          {hint}
        </Text>
      )}

      {displayError && (
        <Text as="p" variant="body-sm" className="text-[#8B2626]">
          {displayError}
        </Text>
      )}
    </div>
  );
}
