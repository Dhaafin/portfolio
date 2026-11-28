import Text from "@/components/atoms/Text";
import SectionLink from "@/components/organism/shared/SectionLink";
import ProjectItem from "./molecules/ProjectItem";

const LANDING_PROJECT_LIMIT = 3;

function selectPreviewProjects(projects, limit) {
  return [...projects]
    .sort((a, b) => {
      const featuredDiff =
        Number(Boolean(b.is_featured)) - Number(Boolean(a.is_featured));
      if (featuredDiff !== 0) return featuredDiff;
      return (a.order ?? 99) - (b.order ?? 99);
    })
    .slice(0, limit);
}

export default function ProjectsSection({
  heading = "Projects",
  projects = [],
  limit = LANDING_PROJECT_LIMIT,
}) {
  if (!projects.length) return null;

  const visibleProjects = selectPreviewProjects(projects, limit);
  const countLabel = `${projects.length} ${projects.length === 1 ? "work" : "works"}`;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="pt-lg md:pt-xl border-t border-light-outline-variant flex flex-col gap-md md:gap-lg"
    >
      <div className="flex items-baseline justify-between gap-md md:gap-lg">
        <Text as="h2" id="projects-heading" variant="headline-sm" tone="light">
          {heading}
        </Text>
        <Text as="span" variant="body-sm" tone="light-muted" tabular>
          {countLabel}
        </Text>
      </div>

      <ul className="flex flex-col gap-lg md:gap-xl">
        {visibleProjects.map((project) => (
          <ProjectItem key={project.id} project={project} />
        ))}
      </ul>

      <SectionLink href="/projects" label="Read more" />
    </section>
  );
}
