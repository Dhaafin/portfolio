export function slugifyHeading(text = "") {
  return text
    .toLowerCase()
    .trim()
    .replace(/[`*_~[\]()]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function createHeadingIdResolver() {
  const seen = new Map();
  let index = 0;

  return function resolveHeadingId(text = "") {
    index += 1;
    const baseId = slugifyHeading(text) || `section-${index}`;
    const count = seen.get(baseId) || 0;
    seen.set(baseId, count + 1);
    return count === 0 ? baseId : `${baseId}-${count + 1}`;
  };
}

export function extractHeadings(markdown = "") {
  if (!markdown) return [];

  const lines = markdown.split("\n");
  const headings = [];
  const resolveId = createHeadingIdResolver();
  let inCodeFence = false;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (trimmed.startsWith("```") || trimmed.startsWith("~~~")) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;

    const match = trimmed.match(/^(#{2,3})\s+(.+)$/);
    if (!match) continue;

    const level = match[1].length;
    const text = match[2]
      .replace(/\s+#+\s*$/, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_`~]/g, "")
      .trim();

    if (!text) continue;

    headings.push({
      id: resolveId(text),
      level,
      text,
    });
  }

  return headings;
}

export function estimateReadingStats(markdown = "") {
  if (!markdown) {
    return { words: 0, minutes: 0 };
  }

  const plain = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#>*_~\-]/g, " ")
    .trim();

  if (!plain) {
    return { words: 0, minutes: 0 };
  }

  const words = plain.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 220));
  return { words, minutes };
}
