import ProjectForm from "@/components/organism/admin/ProjectForm";
import AdminPageHeader from "@/components/organism/admin/shared/AdminPageHeader";

export const metadata = {
  title: "New project — Dhaafin",
  description: "Add a new project to the portfolio index.",
};

export default function NewProjectPage() {
  return (
    <div className="flex flex-col gap-section">
      <AdminPageHeader
        backHref="/admin/projects"
        backLabel="Back to projects"
        title="New project"
        description="Add a new work to the portfolio index."
      />

      <ProjectForm />
    </div>
  );
}
