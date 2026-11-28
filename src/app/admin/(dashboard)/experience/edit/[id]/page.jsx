import { notFound } from "next/navigation";
import { db } from "@/lib/db/index.js";
import AdminPageHeader from "@/components/organism/admin/shared/AdminPageHeader";
import ExperienceForm from "../../components/ExperienceForm";

export const metadata = {
  title: "Edit experience — Dhaafin",
  description: "Update an existing career timeline entry.",
};

export default async function EditExperiencePage({ params }) {
  const { id } = await params;

  const experience = await db.query.experiences.findFirst({
    where: (experiences, { eq }) => eq(experiences.id, id),
  });

  if (!experience) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-section">
      <AdminPageHeader
        backHref="/admin/experience"
        backLabel="Back to experience"
        title="Edit experience"
        description={[experience.company, experience.role]
          .filter(Boolean)
          .join(" · ")}
      />

      <ExperienceForm initialData={experience} />
    </div>
  );
}
