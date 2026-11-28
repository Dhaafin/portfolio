import { notFound } from "next/navigation";
import { getAllProjects, getProjectById } from "@/services/projects";
import { formatEditorialDescription } from "@/lib/editorialFormatters";
import { estimateReadingStats } from "@/lib/markdown";
import ReadArticle from "@/components/organism/read/ReadArticle";

function parseProjectLinks(project) {
  const links = [];

  if (project.demo_url) {
    links.push({ label: "Live ↗", href: project.demo_url });
  }

  if (project.github_url) {
    const repos = project.github_url
      .split(",")
      .map((url) => url.trim())
      .filter(Boolean);

    repos.forEach((href, index) => {
      links.push({
        label: repos.length > 1 ? `Source ${index + 1} ↗` : "Source ↗",
        href,
      });
    });
  }

  return links;
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = await getProjectById(id);

  if (!project || project.is_published === false) {
    return { title: "Project not found — Dhaafin" };
  }

  return {
    title: `${project.title} — Dhaafin`,
    description:
      formatEditorialDescription(project.description) ||
      `Project notes and engineering details for ${project.title}.`,
  };
}

export default async function ProjectReadPage({ params }) {
  const { id } = await params;
  const project = await getProjectById(id);

  if (!project || project.is_published === false) {
    notFound();
  }

  const allProjects = await getAllProjects();
  const publishedProjects = (allProjects || []).filter(
    (item) => item.is_published !== false
  );
  const currentIndex = publishedProjects.findIndex((item) => item.id === id);
  const nextProject =
    currentIndex >= 0 && currentIndex + 1 < publishedProjects.length
      ? publishedProjects[currentIndex + 1]
      : null;

  const hasLongForm = Boolean(project.details?.trim());
  const shortDescription = formatEditorialDescription(project.description);
  const bodyMarkdown = hasLongForm ? project.details : shortDescription;
  const stats = estimateReadingStats(bodyMarkdown);

  const meta = [
    project.year,
    project.role,
    project.project_type,
    stats.minutes > 0 ? `${stats.minutes} min read` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  const technologies = Array.isArray(project.technologies)
    ? project.technologies
    : [];

  return (
    <ReadArticle
      category="Project"
      title={project.title}
      description={hasLongForm ? shortDescription : undefined}
      meta={meta}
      links={parseProjectLinks(project)}
      coverImage={
        project.image_url
          ? { src: project.image_url, alt: project.title }
          : undefined
      }
      markdown={bodyMarkdown}
      technologies={technologies}
      backHref="/projects"
      backLabel="Back to projects"
      nextItem={
        nextProject
          ? { title: nextProject.title, href: `/projects/${nextProject.id}` }
          : null
      }
    />
  );
}
