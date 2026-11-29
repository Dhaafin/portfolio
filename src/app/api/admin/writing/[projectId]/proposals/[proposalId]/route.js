import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/adminSession.js";
import { resolveWritingProposal } from "@/services/writing.js";

const resolveSchema = z.object({
  status: z.enum(["applied", "dismissed"]),
});

export async function PATCH(request, { params }) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { projectId, proposalId } = await params;

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = resolveSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Status must be 'applied' or 'dismissed'" },
      { status: 400 }
    );
  }

  const resolved = await resolveWritingProposal(
    projectId,
    proposalId,
    parsed.data.status
  );

  if (!resolved) {
    return NextResponse.json({ error: "Proposal not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true, ...resolved });
}
