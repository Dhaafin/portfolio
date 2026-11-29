import { and, desc, eq, sql } from "drizzle-orm";
import { db } from "@/lib/db/index.js";
import { writingDrafts, writingProposals } from "@/lib/db/schema.js";

export const WRITING_PROPOSAL_KINDS = [
  "note",
  "replace_section",
  "insert_after_heading",
  "append_section",
  "replace_draft",
];

export const WRITING_PROPOSAL_STATUSES = ["pending", "applied", "dismissed"];

export async function getWorkingDraft(projectId) {
  return db.query.writingDrafts.findFirst({
    where: (table, { eq: eqOp }) => eqOp(table.project_id, projectId),
  });
}

export async function upsertWorkingDraft(projectId, content) {
  const updatedAt = new Date().toISOString();
  await db
    .insert(writingDrafts)
    .values({
      project_id: projectId,
      content: content ?? "",
      updated_at: updatedAt,
    })
    .onConflictDoUpdate({
      target: writingDrafts.project_id,
      set: {
        content: content ?? "",
        updated_at: updatedAt,
      },
    });

  return updatedAt;
}

export async function clearWorkingDraft(projectId) {
  await db
    .delete(writingDrafts)
    .where(eq(writingDrafts.project_id, projectId));
}

export async function listWritingProposals(
  projectId,
  { status = "pending", limit = 50 } = {}
) {
  const conditions = [eq(writingProposals.project_id, projectId)];
  if (status && status !== "all") {
    conditions.push(eq(writingProposals.status, status));
  }

  return db
    .select()
    .from(writingProposals)
    .where(and(...conditions))
    .orderBy(desc(writingProposals.created_at))
    .limit(limit);
}

export async function createWritingProposal({
  project_id,
  kind,
  target_heading = null,
  title,
  rationale,
  proposed_markdown = null,
}) {
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  await db.insert(writingProposals).values({
    id,
    project_id,
    kind,
    target_heading: target_heading?.trim() || null,
    title: title.trim(),
    rationale: rationale.trim(),
    proposed_markdown: proposed_markdown?.trim() || null,
    status: "pending",
    created_at: createdAt,
    resolved_at: null,
  });

  return {
    id,
    project_id,
    kind,
    target_heading: target_heading?.trim() || null,
    title: title.trim(),
    rationale: rationale.trim(),
    proposed_markdown: proposed_markdown?.trim() || null,
    status: "pending",
    created_at: createdAt,
    resolved_at: null,
  };
}

export async function resolveWritingProposal(projectId, proposalId, status) {
  const resolvedAt = new Date().toISOString();
  const updated = await db
    .update(writingProposals)
    .set({
      status,
      resolved_at: resolvedAt,
    })
    .where(
      and(
        eq(writingProposals.id, proposalId),
        eq(writingProposals.project_id, projectId)
      )
    )
    .returning({ id: writingProposals.id });

  return updated.length > 0 ? { id: proposalId, status, resolved_at: resolvedAt } : null;
}

export async function countPendingProposalsByProject() {
  const rows = await db
    .select({
      project_id: writingProposals.project_id,
      count: sql`count(*)`,
    })
    .from(writingProposals)
    .where(eq(writingProposals.status, "pending"))
    .groupBy(writingProposals.project_id);

  return new Map(rows.map((r) => [r.project_id, Number(r.count)]));
}
