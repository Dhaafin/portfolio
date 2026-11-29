import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/adminSession.js";
import { getProjectById } from "@/services/projects.js";
import {
  getWorkingDraft,
  listWritingProposals,
  upsertWorkingDraft,
} from "@/services/writing.js";

const syncDraftSchema = z.object({
  content: z.string(),
});

export async function GET(_request, { params }) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { projectId } = await params;
  const project = await getProjectById(projectId);
  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  const [proposals, workingDraft] = await Promise.all([
    listWritingProposals(projectId, { status: "pending" }),
    getWorkingDraft(projectId),
  ]);

  return NextResponse.json({
    proposals,
    workingDraftUpdatedAt: workingDraft?.updated_at ?? null,
  });
}

export async function PUT(request, { params }) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { projectId } = await params;
  const project = await getProjectById(projectId);
  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = syncDraftSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid draft payload" },
      { status: 400 }
    );
  }

  const updatedAt = await upsertWorkingDraft(projectId, parsed.data.content);
  return NextResponse.json({ ok: true, updatedAt });
}
