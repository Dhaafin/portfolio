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

function normalizeNewlines(text = "") {
  return (text || "").replace(/\r\n/g, "\n");
}

function cleanHeadingLabel(rawText = "") {
  return rawText
    .replace(/\s+#+\s*$/, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`~]/g, "")
    .trim();
}

export function parseMarkdownSections(markdown = "") {
  const normalized = normalizeNewlines(markdown);
  const lines = normalized ? normalized.split("\n") : [];
  const sections = [];
  const resolveId = createHeadingIdResolver();

  let inCodeFence = false;
  const headingIndices = [];

  for (let i = 0; i < lines.length; i += 1) {
    const trimmed = lines[i].trim();
    if (trimmed.startsWith("```") || trimmed.startsWith("~~~")) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;

    const match = trimmed.match(/^(#{2,3})\s+(.+)$/);
    if (!match) continue;

    const heading = cleanHeadingLabel(match[2]);
    if (!heading) continue;

    headingIndices.push({
      lineIndex: i,
      level: match[1].length,
      heading,
      id: resolveId(heading),
      headingLine: lines[i],
    });
  }

  const firstHeadingLine =
    headingIndices.length > 0 ? headingIndices[0].lineIndex : lines.length;
  const introLines = lines.slice(0, firstHeadingLine);

  sections.push({
    id: "intro",
    level: 0,
    heading: "Intro",
    headingLine: null,
    startLine: 0,
    endLine: firstHeadingLine,
    body: introLines.join("\n").trim(),
  });

  for (let idx = 0; idx < headingIndices.length; idx += 1) {
    const current = headingIndices[idx];
    const nextStart =
      idx + 1 < headingIndices.length
        ? headingIndices[idx + 1].lineIndex
        : lines.length;
    const bodyLines = lines.slice(current.lineIndex + 1, nextStart);

    sections.push({
      id: current.id,
      level: current.level,
      heading: current.heading,
      headingLine: current.headingLine,
      startLine: current.lineIndex,
      endLine: nextStart,
      body: bodyLines.join("\n").trim(),
    });
  }

  return sections;
}

function findMatchingSection(sections, targetHeading = "") {
  const rawTarget = (targetHeading || "").trim();
  if (!rawTarget) return null;

  const normalizedTarget = rawTarget.toLowerCase();
  const slugTarget = slugifyHeading(rawTarget);

  if (normalizedTarget === "intro" || slugTarget === "intro") {
    return sections.find((s) => s.level === 0) || null;
  }

  return (
    sections.find(
      (s) =>
        s.level > 0 &&
        (s.heading.toLowerCase() === normalizedTarget ||
          s.id === slugTarget ||
          slugifyHeading(s.heading) === slugTarget)
    ) || null
  );
}

function joinBlocks(blocks) {
  return blocks
    .map((block) => block.trim())
    .filter(Boolean)
    .join("\n\n");
}

export function applyProposalToMarkdown(markdown = "", proposal = {}) {
  const normalized = normalizeNewlines(markdown);
  const kind = proposal.kind;
  const proposed = normalizeNewlines(proposal.proposed_markdown || "").trim();

  if (!proposed) {
    return {
      ok: false,
      error: "This proposal does not include Markdown content to apply.",
    };
  }

  if (kind === "replace_draft") {
    return { ok: true, markdown: proposed, matchedHeading: null };
  }

  if (kind === "append_section") {
    return {
      ok: true,
      markdown: joinBlocks([normalized, proposed]),
      matchedHeading: null,
    };
  }

  const lines = normalized ? normalized.split("\n") : [];
  const sections = parseMarkdownSections(normalized);
  const match = findMatchingSection(sections, proposal.target_heading);

  if (!match) {
    return {
      ok: false,
      error: `Could not find section "${proposal.target_heading || ""}" in the current draft. It may have been renamed or removed.`,
    };
  }

  const before = lines.slice(0, match.startLine).join("\n").trim();
  const after = lines.slice(match.endLine).join("\n").trim();

  if (kind === "insert_after_heading") {
    const existingSection = lines
      .slice(match.startLine, match.endLine)
      .join("\n")
      .trim();

    return {
      ok: true,
      markdown: joinBlocks([before, existingSection, proposed, after]),
      matchedHeading: match.heading,
    };
  }

  if (kind === "replace_section") {
    const startsWithHeading = /^#{2,3}\s+/.test(proposed);
    const replacement =
      match.level > 0 && !startsWithHeading && match.headingLine
        ? `${match.headingLine}\n\n${proposed}`
        : proposed;

    return {
      ok: true,
      markdown: joinBlocks([before, replacement, after]),
      matchedHeading: match.heading,
    };
  }

  return {
    ok: false,
    error: `Unsupported proposal kind "${kind}".`,
  };
}
