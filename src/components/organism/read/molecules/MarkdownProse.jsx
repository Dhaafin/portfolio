import { isValidElement } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { createHeadingIdResolver } from "@/lib/markdown";

function extractNodeText(node) {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractNodeText).join("");
  }
  if (isValidElement(node) && node.props?.children) {
    return extractNodeText(node.props.children);
  }
  return "";
}

export default function MarkdownProse({ markdown = "" }) {
  if (!markdown?.trim()) return null;

  const resolveId = createHeadingIdResolver();

  return (
    <div className="prose-content max-w-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children, ...props }) => {
            const id = resolveId(extractNodeText(children));
            return (
              <h2 id={id} className="scroll-mt-xl" {...props}>
                {children}
              </h2>
            );
          },
          h3: ({ children, ...props }) => {
            const id = resolveId(extractNodeText(children));
            return (
              <h3 id={id} className="scroll-mt-xl" {...props}>
                {children}
              </h3>
            );
          },
          a: ({ href, children, ...props }) => {
            const isExternal = Boolean(href && /^https?:\/\//i.test(href));
            return (
              <a
                href={href}
                {...(isExternal
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                {...props}
              >
                {children}
              </a>
            );
          },
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
