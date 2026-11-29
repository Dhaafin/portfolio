import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import nextEnv from "@next/env";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { and, asc, desc, eq, sql } from "drizzle-orm";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import * as schema from "../src/lib/db/schema.js";
import {
  estimateReadingStats,
  extractHeadings,
  parseMarkdownSections,
} from "../src/lib/markdown.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");

// Load .env / .env.local silently so stdout remains strictly JSON-RPC for MCP stdio
const { loadEnvConfig } = nextEnv;
loadEnvConfig(REPO_ROOT, false, {
  info: () => {},
  error: (...args) => console.error(...args),
});

if (!process.env.TURSO_CONNECTION_URL) {
  console.error(
    "[portfolio-writing-mcp] Missing TURSO_CONNECTION_URL in environment or .env.local"
  );
  process.exit(1);
}

const client = createClient({
  url: process.env.TURSO_CONNECTION_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

const db = drizzle(client, { schema });
const { projects, writingDrafts, writingProposals } = schema;

const EDITORIAL_STYLE_GUIDE = `# Dhaafin — Editorial Paper Writing Guide

## Voice & Tone
- Honest, calm, engineering-first narrative — like a thoughtful notebook or monograph, not a marketing pitch.
- Sentence case for all headings and titles.
- Ground every claim in concrete architecture decisions, trade-offs, constraints, and real outcomes.
- Avoid promotional adjectives ("revolutionary", "seamless", "cutting-edge", "robust") and AI clichés ("delve", "testament to", "it's worth noting").
- Prefer crisp paragraphs over dense walls of text or bloated bullet lists.

## Markdown Conventions for WriteStudio
- Use \`##\` (Heading 2) for main chapters and \`###\` (Heading 3) for subsections. Avoid \`#\` (the page title is already rendered as H1).
- Typical flow for a project case study:
  - Short lead paragraph (Intro — before the first \`##\`) setting context in 2–4 sentences.
  - \`## Context\` or \`## The problem\`
  - \`## Architecture decisions\` (trade-offs, why X over Y)
  - \`## Challenges & fixes\`
  - \`## Outcomes\`
- When collaborating via \`propose_edit\`, target a specific heading (or \`Intro\`) and explain *why* in \`rationale\` so the author can evaluate and apply or dismiss smoothly inside WriteStudio.
`;

const server = new McpServer({
  name: "portfolio-writing",
  version: "1.0.0",
});

server.registerResource(
  "editorial-style-guide",
  "portfolio://editorial-style-guide",
  {
    title: "Dhaafin Editorial Paper Writing Guide",
    description:
      "Voice, tone, and Markdown conventions for project case studies in WriteStudio.",
    mimeType: "text/markdown",
  },
  async (uri) => ({
    contents: [
      {
        uri: uri.href,
        mimeType: "text/markdown",
        text: EDITORIAL_STYLE_GUIDE,
      },
    ],
  })
);

server.registerTool(
  "list_projects",
  {
    title: "List portfolio projects",
    description:
      "Lists all portfolio projects with their IDs, publication status, whether a live Co-write working draft exists, and how many pending agent proposals are waiting.",
    inputSchema: {},
  },
  async () => {
    const [allProjects, allDrafts, pendingCounts] = await Promise.all([
      db.select().from(projects).orderBy(asc(projects.order)),
      db.select().from(writingDrafts),
      db
        .select({
          project_id: writingProposals.project_id,
          count: sql`count(*)`,
        })
        .from(writingProposals)
        .where(eq(writingProposals.status, "pending"))
        .groupBy(writingProposals.project_id),
    ]);

    const draftMap = new Map(allDrafts.map((d) => [d.project_id, d]));
    const countMap = new Map(
      pendingCounts.map((row) => [row.project_id, Number(row.count)])
    );

    const summary = allProjects.map((project) => {
      const workingDraft = draftMap.get(project.id);
      const effectiveText = workingDraft?.content ?? project.details ?? "";
      const stats = estimateReadingStats(effectiveText);

      return {
        id: project.id,
        title: project.title,
        year: project.year,
        role: project.role,
        project_type: project.project_type,
        is_published: Boolean(project.is_published),
        has_working_draft: Boolean(workingDraft),
        working_draft_updated_at: workingDraft?.updated_at ?? null,
        pending_proposals: countMap.get(project.id) ?? 0,
        words: stats.words,
      };
    });

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(summary, null, 2),
        },
      ],
    };
  }
);

server.registerTool(
  "read_draft",
  {
    title: "Read project draft and outline",
    description:
      "Reads a project's metadata, structured heading outline, active Markdown draft (preferring the live unsaved Co-write draft if active, else saved project details), and pending proposals.",
    inputSchema: {
      projectId: z.string().min(1).describe("The project ID from list_projects"),
    },
  },
  async ({ projectId }) => {
    const [project] = await db
      .select()
      .from(projects)
      .where(eq(projects.id, projectId))
      .limit(1);

    if (!project) {
      return {
        isError: true,
        content: [
          {
            type: "text",
            text: `Project "${projectId}" not found. Call list_projects to see valid project IDs.`,
          },
        ],
      };
    }

    const [[workingDraft], pendingProposals] = await Promise.all([
      db
        .select()
        .from(writingDrafts)
        .where(eq(writingDrafts.project_id, projectId))
        .limit(1),
      db
        .select()
        .from(writingProposals)
        .where(
          and(
            eq(writingProposals.project_id, projectId),
            eq(writingProposals.status, "pending")
          )
        )
        .orderBy(desc(writingProposals.created_at)),
    ]);

    const content = workingDraft ? workingDraft.content : project.details || "";
    const headings = extractHeadings(content);
    const sections = parseMarkdownSections(content).map((section) => ({
      id: section.id,
      heading: section.heading,
      level: section.level,
      wordCount: estimateReadingStats(section.body).words,
    }));
    const stats = estimateReadingStats(content);

    const payload = {
      project: {
        id: project.id,
        title: project.title,
        role: project.role,
        year: project.year,
        project_type: project.project_type,
        description: project.description,
        technologies: project.technologies,
        github_url: project.github_url,
        demo_url: project.demo_url,
      },
      source: workingDraft ? "live_working_draft" : "saved_details",
      working_draft_updated_at: workingDraft?.updated_at ?? null,
      stats,
      outline: headings,
      sections,
      content,
      pending_proposals: pendingProposals.map((p) => ({
        id: p.id,
        kind: p.kind,
        target_heading: p.target_heading,
        title: p.title,
        created_at: p.created_at,
      })),
    };

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(payload, null, 2),
        },
      ],
    };
  }
);

server.registerTool(
  "add_editorial_note",
  {
    title: "Add editorial note or review",
    description:
      "Posts a non-destructive editorial note, critique, brainstorm, or question that appears live in WriteStudio's Co-write panel without modifying the draft text.",
    inputSchema: {
      projectId: z.string().min(1).describe("Target project ID"),
      title: z
        .string()
        .min(1)
        .max(140)
        .describe("Short sentence-case summary of the note"),
      rationale: z
        .string()
        .min(1)
        .describe("Detailed feedback, critique, or ideas (Markdown supported)"),
      targetHeading: z
        .string()
        .optional()
        .describe(
          'Optional heading label this note refers to (e.g. "Intro" or an existing H2/H3 text)'
        ),
    },
  },
  async ({ projectId, title, rationale, targetHeading }) => {
    const [project] = await db
      .select({ id: projects.id, title: projects.title })
      .from(projects)
      .where(eq(projects.id, projectId))
      .limit(1);

    if (!project) {
      return {
        isError: true,
        content: [
          { type: "text", text: `Project "${projectId}" not found.` },
        ],
      };
    }

    const id = crypto.randomUUID();
    const createdAt = new Date().toISOString();

    await db.insert(writingProposals).values({
      id,
      project_id: projectId,
      kind: "note",
      target_heading: targetHeading?.trim() || null,
      title: title.trim(),
      rationale: rationale.trim(),
      proposed_markdown: null,
      status: "pending",
      created_at: createdAt,
      resolved_at: null,
    });

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              ok: true,
              id,
              project: project.title,
              kind: "note",
              target_heading: targetHeading?.trim() || null,
              title: title.trim(),
              created_at: createdAt,
            },
            null,
            2
          ),
        },
      ],
    };
  }
);

server.registerTool(
  "propose_edit",
  {
    title: "Propose a Markdown edit",
    description:
      "Submits a pending Markdown edit proposal to WriteStudio's Co-write panel so the author can read it side-by-side and click Apply or Dismiss. Never overwrites saved project details directly. Targets a specific H2/H3 heading block (up to the next heading) or 'Intro' for text before the first heading.",
    inputSchema: {
      projectId: z.string().min(1).describe("Target project ID"),
      kind: z
        .enum([
          "replace_section",
          "insert_after_heading",
          "append_section",
          "replace_draft",
        ])
        .describe("How the proposal should be applied when accepted"),
      title: z
        .string()
        .min(1)
        .max(140)
        .describe("Short sentence-case title describing the proposed change"),
      rationale: z
        .string()
        .min(1)
        .describe("Why this change improves clarity, flow, or accuracy"),
      proposedMarkdown: z
        .string()
        .min(1)
        .describe("Clean Markdown content to apply (use ## / ### headings)"),
      targetHeading: z
        .string()
        .optional()
        .describe(
          'Required for replace_section and insert_after_heading. Exact H2/H3 text or "Intro".'
        ),
    },
  },
  async ({
    projectId,
    kind,
    title,
    rationale,
    proposedMarkdown,
    targetHeading,
  }) => {
    if (
      (kind === "replace_section" || kind === "insert_after_heading") &&
      !targetHeading?.trim()
    ) {
      return {
        isError: true,
        content: [
          {
            type: "text",
            text: `targetHeading is required when kind is "${kind}". Use "Intro" or an existing heading from read_draft.`,
          },
        ],
      };
    }

    const [project] = await db
      .select({ id: projects.id, title: projects.title })
      .from(projects)
      .where(eq(projects.id, projectId))
      .limit(1);

    if (!project) {
      return {
        isError: true,
        content: [
          { type: "text", text: `Project "${projectId}" not found.` },
        ],
      };
    }

    const id = crypto.randomUUID();
    const createdAt = new Date().toISOString();

    await db.insert(writingProposals).values({
      id,
      project_id: projectId,
      kind,
      target_heading: targetHeading?.trim() || null,
      title: title.trim(),
      rationale: rationale.trim(),
      proposed_markdown: proposedMarkdown.trim(),
      status: "pending",
      created_at: createdAt,
      resolved_at: null,
    });

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              ok: true,
              id,
              project: project.title,
              kind,
              target_heading: targetHeading?.trim() || null,
              title: title.trim(),
              status: "pending",
              created_at: createdAt,
            },
            null,
            2
          ),
        },
      ],
    };
  }
);

server.registerTool(
  "list_proposals",
  {
    title: "List writing notes and proposals",
    description:
      "Lists editorial notes and edit proposals for a project filtered by status (pending, applied, dismissed, or all).",
    inputSchema: {
      projectId: z.string().min(1).describe("Target project ID"),
      status: z
        .enum(["pending", "applied", "dismissed", "all"])
        .optional()
        .default("pending")
        .describe("Filter by proposal status"),
    },
  },
  async ({ projectId, status = "pending" }) => {
    const conditions = [eq(writingProposals.project_id, projectId)];
    if (status !== "all") {
      conditions.push(eq(writingProposals.status, status));
    }

    const rows = await db
      .select()
      .from(writingProposals)
      .where(and(...conditions))
      .orderBy(desc(writingProposals.created_at))
      .limit(50);

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(rows, null, 2),
        },
      ],
    };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("[portfolio-writing-mcp] Running on stdio");
}

main().catch((error) => {
  console.error("[portfolio-writing-mcp] Fatal error:", error);
  process.exit(1);
});
