import { db } from "@/lib/db/index.js";
import Button from "@/components/atoms/Button";
import AdminPageHeader from "@/components/organism/admin/shared/AdminPageHeader";
import AdminEmptyState from "@/components/organism/admin/shared/AdminEmptyState";
import SortableProjectList from "@/components/organism/admin/SortableProjectList";

export const metadata = {
  title: "Projects — Dhaafin",
  description: "Manage, edit, and reorder portfolio projects.",
};

export default async function AdminProjectsPage() {
  const projects = await db.query.projects.findMany({
    orderBy: (projects, { asc }) => [asc(projects.order)],
  });

  const total = projects.length;
  const published = projects.filter((p) => p.is_published).length;
  const draft = total - published;
  const listKey = projects.map((p) => `${p.id}:${p.order}`).join("|");

  return (
    <div className="flex flex-col gap-section">
      <AdminPageHeader
        title="Projects"
        description="Manage, edit, and reorder portfolio works."
        meta={`${total} ${total === 1 ? "work" : "works"} · ${published} published · ${draft} draft`}
        actions={
          <Button href="/admin/projects/new" variant="solid" tone="light">
            + New project
          </Button>
        }
      />

      {total === 0 ? (
        <AdminEmptyState
          title="No projects yet"
          description="Create your first project to populate the portfolio index."
          actionHref="/admin/projects/new"
          actionLabel="+ New project"
        />
      ) : (
        <SortableProjectList key={listKey} initialItems={projects} />
      )}
    </div>
  );
}
