"use client";

import Text from "@/components/atoms/Text";
import Spinner from "@/components/atoms/Spinner";

function ToolButton({
  active = false,
  disabled = false,
  onClick,
  title,
  className = "",
  children,
}) {
  return (
    <button
      type="button"
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-label={title}
      aria-pressed={active}
      className={[
        "h-8 px-sm rounded-none font-label text-body-sm transition-colors duration-150 ease-link-hover focus-visible:outline focus-visible:outline-1 focus-visible:outline-light-on-surface cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed",
        active
          ? "bg-light-on-surface text-light-on-primary"
          : "text-light-muted hover:text-light-on-surface hover:bg-light-surface-container-low",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </button>
  );
}

function Divider() {
  return (
    <span
      aria-hidden="true"
      className="w-px h-4 bg-light-outline-variant mx-xs shrink-0"
    />
  );
}

export default function EditorToolbar({
  editor,
  mode,
  onToggleMode,
  onOpenLinkBar,
  isLinkBarOpen,
  hasImageUpload,
  isUploadingImage,
  onTriggerImageUpload,
  stats,
}) {
  const isSource = mode === "source";
  const isDisabled = isSource || !editor;

  return (
    <div className="border-b border-light-outline-variant bg-light-surface px-sm py-xs flex flex-wrap items-center justify-between gap-sm">
      <div
        role="toolbar"
        aria-label="Formatting controls"
        className="flex flex-wrap items-center gap-0.5"
      >
        <ToolButton
          title="Heading 2"
          disabled={isDisabled}
          active={!isDisabled && editor.isActive("heading", { level: 2 })}
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
          className="font-headline"
        >
          H2
        </ToolButton>
        <ToolButton
          title="Heading 3"
          disabled={isDisabled}
          active={!isDisabled && editor.isActive("heading", { level: 3 })}
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 3 }).run()
          }
          className="font-headline"
        >
          H3
        </ToolButton>

        <Divider />

        <ToolButton
          title="Bold (Ctrl+B)"
          disabled={isDisabled}
          active={!isDisabled && editor.isActive("bold")}
          onClick={() => editor.chain().focus().toggleBold().run()}
          className="font-medium"
        >
          B
        </ToolButton>
        <ToolButton
          title="Italic (Ctrl+I)"
          disabled={isDisabled}
          active={!isDisabled && editor.isActive("italic")}
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className="italic font-headline"
        >
          I
        </ToolButton>
        <ToolButton
          title="Inline code"
          disabled={isDisabled}
          active={!isDisabled && editor.isActive("code")}
          onClick={() => editor.chain().focus().toggleCode().run()}
          className="font-mono text-[13px]"
        >
          &lt;/&gt;
        </ToolButton>
        <ToolButton
          title="Insert or edit link"
          disabled={isDisabled}
          active={!isDisabled && (editor.isActive("link") || isLinkBarOpen)}
          onClick={onOpenLinkBar}
        >
          Link
        </ToolButton>

        <Divider />

        <ToolButton
          title="Blockquote"
          disabled={isDisabled}
          active={!isDisabled && editor.isActive("blockquote")}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
        >
          Quote
        </ToolButton>
        <ToolButton
          title="Bullet list"
          disabled={isDisabled}
          active={!isDisabled && editor.isActive("bulletList")}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          List
        </ToolButton>
        <ToolButton
          title="Numbered list"
          disabled={isDisabled}
          active={!isDisabled && editor.isActive("orderedList")}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          1.
        </ToolButton>
        <ToolButton
          title="Code block"
          disabled={isDisabled}
          active={!isDisabled && editor.isActive("codeBlock")}
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
        >
          Code
        </ToolButton>
        <ToolButton
          title="Horizontal rule"
          disabled={isDisabled}
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
        >
          Rule
        </ToolButton>

        {hasImageUpload && (
          <>
            <Divider />
            <ToolButton
              title="Insert image"
              disabled={isDisabled || isUploadingImage}
              onClick={onTriggerImageUpload}
              className="inline-flex items-center gap-xs"
            >
              {isUploadingImage ? (
                <>
                  <Spinner size="xs" tone="light" />
                  <span>Uploading</span>
                </>
              ) : (
                "Image"
              )}
            </ToolButton>
          </>
        )}

        <Divider />

        <ToolButton
          title="Undo (Ctrl+Z)"
          disabled={isDisabled || !editor.can().undo()}
          onClick={() => editor.chain().focus().undo().run()}
        >
          Undo
        </ToolButton>
        <ToolButton
          title="Redo (Ctrl+Shift+Z)"
          disabled={isDisabled || !editor.can().redo()}
          onClick={() => editor.chain().focus().redo().run()}
        >
          Redo
        </ToolButton>
      </div>

      <div className="flex items-center gap-md shrink-0 pl-xs">
        <Text as="span" variant="body-sm" tone="light-muted" tabular>
          {stats.words} {stats.words === 1 ? "word" : "words"}
          {stats.minutes > 0 ? ` · ${stats.minutes} min read` : ""}
        </Text>

        <button
          type="button"
          onClick={onToggleMode}
          aria-pressed={isSource}
          className={[
            "h-8 px-sm rounded-none border font-label text-body-sm transition-colors duration-150 ease-link-hover focus-visible:outline focus-visible:outline-1 focus-visible:outline-light-on-surface cursor-pointer",
            isSource
              ? "border-light-on-surface bg-light-on-surface text-light-on-primary"
              : "border-light-outline-variant text-light-muted hover:text-light-on-surface hover:border-light-outline",
          ].join(" ")}
        >
          {isSource ? "Visual" : "Source"}
        </button>
      </div>
    </div>
  );
}
