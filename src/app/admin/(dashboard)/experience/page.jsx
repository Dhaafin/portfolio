import { db } from "@/lib/db/index.js";
import Button from "@/components/atoms/Button";
import AdminPageHeader from "@/components/organism/admin/shared/AdminPageHeader";
import AdminEmptyState from "@/components/organism/admin/shared/AdminEmptyState";
import SortableExperienceList from "@/components/organism/admin/SortableExperienceList";

export const metadata = {
  title: "Experience — Dhaafin",
  description: "Manage career timeline and work history.",
};

export default async function AdminExperiencePage() {
  const experiences = await db.query.experiences.findMany({
    orderBy: (experiences, { asc }) => [asc(experiences.order)],
  });

  const total = experiences.length;
  const listKey = experiences.map((e) => `${e.id}:${e.order}`).join("|");

  return (
    <div className="flex flex-col gap-section">
      <AdminPageHeader
        title="Experience"
        description="Manage career timeline, companies, and roles."
        meta={`${total} ${total === 1 ? "entry" : "entries"}`}
        actions={
          <Button href="/admin/experience/new" variant="solid" tone="light">
            + New experience
          </Button>
        }
      />

      {total === 0 ? (
        <AdminEmptyState
          title="No experience entries yet"
          description="Add your first role to build the career timeline."
          actionHref="/admin/experience/new"
          actionLabel="+ New experience"
        />
      ) : (
        <SortableExperienceList key={listKey} initialItems={experiences} />
      )}
    </div>
  );
}
