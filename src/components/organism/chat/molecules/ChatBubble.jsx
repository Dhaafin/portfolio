"use client";

import { motion } from "framer-motion";
import Text from "@/components/atoms/Text";

function parseInline(text) {
  const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-medium text-light-on-surface">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="px-xs py-0.5 bg-light-surface-container-low border border-light-outline-variant font-mono text-[13px] text-light-on-surface"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

function parseMarkdown(text) {
  if (!text) return null;

  const lines = text.split("\n");
  const blocks = [];
  let listItems = [];

  const flushList = (keyPrefix) => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul
        key={`list-${keyPrefix}`}
        className="mt-sm space-y-xs pl-lg list-disc marker:text-light-muted"
      >
        {listItems.map((item, idx) => (
          <li key={idx} className="text-left">
            {parseInline(item)}
          </li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((rawLine, idx) => {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushList(idx);
      return;
    }

    const isBullet =
      trimmed.startsWith("- ") ||
      trimmed.startsWith("* ") ||
      /^\d+\.\s/.test(trimmed);

    if (isBullet) {
      const cleaned =
        trimmed.startsWith("- ") || trimmed.startsWith("* ")
          ? trimmed.slice(2)
          : trimmed.replace(/^\d+\.\s/, "");
      listItems.push(cleaned);
      return;
    }

    flushList(idx);
    blocks.push(
      <p key={`p-${idx}`} className={blocks.length > 0 ? "mt-sm" : ""}>
        {parseInline(trimmed)}
      </p>
    );
  });

  flushList("end");
  return blocks;
}

export default function ChatBubble({ msg }) {
  const isUser = msg.role === "user";

  return (
    <motion.article
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
      className="py-md first:pt-0 last:pb-0 flex flex-col gap-xs"
    >
      <Text
        as="p"
        variant="body-sm"
        tone="light-muted"
        className={isUser ? "" : "font-display italic"}
      >
        {isUser ? "You" : "Reply"}
      </Text>

      <div
        className={
          isUser
            ? "border-l-2 border-light-on-surface bg-light-surface-container-low px-md py-sm font-body text-body-md text-light-on-surface text-pretty"
            : "font-body text-body-md text-light-on-surface text-pretty"
        }
      >
        {parseMarkdown(msg.content)}
      </div>
    </motion.article>
  );
}
