import AdminPageHeader from "@/components/organism/admin/shared/AdminPageHeader";
import ExperienceForm from "../components/ExperienceForm";

export const metadata = {
  title: "New experience — Dhaafin",
  description: "Add a new entry to the career timeline.",
};

export default function NewExperiencePage() {
  return (
    <div className="flex flex-col gap-section">
      <AdminPageHeader
        backHref="/admin/experience"
        backLabel="Back to experience"
        title="New experience"
        description="Add a new role to the career timeline."
      />

      <ExperienceForm />
    </div>
  );
}
