import { notFound } from "next/navigation";
import { getProjectById } from "@/services/projects.js";
import { listWritingProposals } from "@/services/writing.js";
import {
  saveProjectStory,
  uploadImageAction,
} from "@/app/admin/(dashboard)/projects/actions.js";
import WriteStudio from "@/components/organism/write/WriteStudio";

export const metadata = {
  title: "Write — Dhaafin",
  description: "Write and refine long-form project notes in Markdown.",
};

export default async function WriteProjectPage({ params }) {
  const { id } = await params;
  const project = await getProjectById(id);

  if (!project) {
    notFound();
  }

  const pendingProposals = await listWritingProposals(id, {
    status: "pending",
  });

  const meta = [project.year, project.role, project.project_type]
    .filter(Boolean)
    .join(" · ");

  const handleSave = saveProjectStory.bind(null, id);

  return (
    <WriteStudio
      projectId={id}
      title={project.title}
      meta={meta}
      backHref="/admin/projects"
      backLabel="Back to projects"
      editHref={`/admin/projects/edit/${id}`}
      editLabel="Edit metadata"
      initialValue={project.details || ""}
      initialPendingProposals={pendingProposals}
      onSave={handleSave}
      onUploadImage={uploadImageAction}
      placeholder="Write the story, architecture decisions, and outcomes…"
    />
  );
}
