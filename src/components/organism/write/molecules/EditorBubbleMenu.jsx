"use client";

import { BubbleMenu } from "@tiptap/react/menus";

function BubbleButton({ active = false, onClick, title, className = "", children }) {
  return (
    <button
      type="button"
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      title={title}
      aria-label={title}
      aria-pressed={active}
      className={[
        "h-8 px-sm font-label text-body-sm transition-colors duration-150 ease-link-hover cursor-pointer",
        active
          ? "bg-dark-on-surface text-dark-on-primary"
          : "text-dark-muted hover:text-dark-on-surface hover:bg-dark-surface-container-low",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </button>
  );
}

export default function EditorBubbleMenu({ editor, onOpenLinkBar }) {
  if (!editor) return null;

  return (
    <BubbleMenu
      editor={editor}
      options={{ placement: "top", offset: 8 }}
      shouldShow={({ editor: instance, state }) => {
        if (state.selection.empty) return false;
        if (instance.isActive("codeBlock") || instance.isActive("image")) {
          return false;
        }
        return true;
      }}
    >
      <div className="bg-dark-surface text-dark-on-surface border border-dark-outline flex items-center divide-x divide-dark-outline-variant rounded-none">
        <BubbleButton
          title="Heading 2"
          active={editor.isActive("heading", { level: 2 })}
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
          className="font-headline"
        >
          H2
        </BubbleButton>
        <BubbleButton
          title="Heading 3"
          active={editor.isActive("heading", { level: 3 })}
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 3 }).run()
          }
          className="font-headline"
        >
          H3
        </BubbleButton>
        <BubbleButton
          title="Bold"
          active={editor.isActive("bold")}
          onClick={() => editor.chain().focus().toggleBold().run()}
          className="font-medium"
        >
          B
        </BubbleButton>
        <BubbleButton
          title="Italic"
          active={editor.isActive("italic")}
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className="italic font-headline"
        >
          I
        </BubbleButton>
        <BubbleButton
          title="Inline code"
          active={editor.isActive("code")}
          onClick={() => editor.chain().focus().toggleCode().run()}
          className="font-mono text-[13px]"
        >
          &lt;/&gt;
        </BubbleButton>
        <BubbleButton
          title="Blockquote"
          active={editor.isActive("blockquote")}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
        >
          Quote
        </BubbleButton>
        <BubbleButton
          title="Link"
          active={editor.isActive("link")}
          onClick={onOpenLinkBar}
        >
          Link
        </BubbleButton>
      </div>
    </BubbleMenu>
  );
}
