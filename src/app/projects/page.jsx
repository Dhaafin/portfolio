import EditorialProjectsOrganism from "@/components/organism/projects/EditorialProjectsOrganism";
import { getAllProjects } from "@/services/projects";

export const metadata = {
  title: "Projects — Dhaafin",
  description:
    "Selected full-stack architectures, machine learning pipelines, and web software built by Dhaafin.",
};

export default async function ProjectsPage() {
  const dbProjects = await getAllProjects();
  const publishedProjects = (dbProjects || []).filter(
    (project) => project.is_published !== false
  );

  return <EditorialProjectsOrganism projects={publishedProjects} />;
}
