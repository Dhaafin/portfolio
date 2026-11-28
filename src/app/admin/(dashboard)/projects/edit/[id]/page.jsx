import { notFound } from "next/navigation";
import { db } from "@/lib/db/index.js";
import ProjectForm from "@/components/organism/admin/ProjectForm";
import AdminPageHeader from "@/components/organism/admin/shared/AdminPageHeader";

export const metadata = {
  title: "Edit project — Dhaafin",
  description: "Update an existing portfolio project.",
};

export default async function EditProjectPage({ params }) {
  const { id } = await params;

  const project = await db.query.projects.findFirst({
    where: (projects, { eq }) => eq(projects.id, id),
  });

  if (!project) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-section">
      <AdminPageHeader
        backHref="/admin/projects"
        backLabel="Back to projects"
        title="Edit project"
        description={project.title}
      />

      <ProjectForm initialData={project} id={id} />
    </div>
  );
}
