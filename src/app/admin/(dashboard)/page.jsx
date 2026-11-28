import { db } from "@/lib/db/index.js";
import {
  projects as projectsTable,
  experiences as experiencesTable,
  certifications as certificationsTable,
  documents as documentsTable,
} from "@/lib/db/schema.js";
import OverviewOrganism from "@/components/organism/admin/OverviewOrganism";

export const metadata = {
  title: "Overview — Dhaafin",
  description: "Portfolio content management and desk summary.",
};

export default async function AdminOverviewPage() {
  const [projects, experiences, certifications, documents] = await Promise.all([
    db.select({ is_published: projectsTable.is_published }).from(projectsTable),
    db.select({ id: experiencesTable.id }).from(experiencesTable),
    db.select({ id: certificationsTable.id }).from(certificationsTable),
    db.select({ id: documentsTable.id }).from(documentsTable),
  ]);

  const publishedProjects = (projects ?? []).filter((p) => p.is_published).length;
  const projectsTotal = projects?.length ?? 0;

  return (
    <OverviewOrganism
      counts={{
        projectsTotal,
        publishedProjects,
        draftProjects: projectsTotal - publishedProjects,
        experiencesCount: experiences?.length ?? 0,
        certificationsCount: certifications?.length ?? 0,
        documentsCount: documents?.length ?? 0,
      }}
    />
  );
}
