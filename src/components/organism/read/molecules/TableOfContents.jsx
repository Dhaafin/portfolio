"use client";

import { useEffect, useState } from "react";
import Text from "@/components/atoms/Text";

export default function TableOfContents({ headings = [] }) {
  const [activeId, setActiveId] = useState(headings[0]?.id || "");

  useEffect(() => {
    if (headings.length === 0) return;

    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-12% 0px -70% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  const handleJump = (event, id) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;

    setActiveId(id);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <aside
      aria-label="Table of contents"
      className="md:sticky md:top-lg flex flex-col gap-md"
    >
      <Text as="span" variant="body-sm" tone="light-muted">
        Contents
      </Text>

      <nav className="flex flex-col gap-sm border-l border-light-outline-variant pl-md">
        {headings.map((heading) => {
          const isActive = activeId === heading.id;
          return (
            <a
              key={heading.id}
              href={`#${heading.id}`}
              onClick={(event) => handleJump(event, heading.id)}
              aria-current={isActive ? "location" : undefined}
              className={[
                "font-body text-body-sm transition-colors duration-150 ease-link-hover focus-visible:outline focus-visible:outline-1 focus-visible:outline-light-on-surface rounded-xs",
                heading.level === 3 ? "pl-sm" : "",
                isActive
                  ? "text-light-on-surface underline decoration-light-outline underline-offset-4"
                  : "text-light-muted hover:text-light-on-surface",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {heading.text}
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
