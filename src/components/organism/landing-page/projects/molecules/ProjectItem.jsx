import Text from "@/components/atoms/Text";
import Button from "@/components/atoms/Button";
import { formatEditorialDescription } from "@/lib/editorialFormatters";

export default function ProjectItem({ project }) {
  const href = project.demo_url || project.github_url || "/projects";
  const isExternal = Boolean(project.demo_url || project.github_url);
  const desktopMeta = [project.role, project.project_type]
    .filter(Boolean)
    .join(" · ");
  const mobileMeta = [project.year, project.role, project.project_type]
    .filter(Boolean)
    .join(" · ");
  const description = formatEditorialDescription(project.description);

  return (
    <li className="grid grid-cols-1 md:grid-cols-[1fr_auto] md:gap-x-lg gap-y-xs items-baseline">
      <Button
        href={href}
        external={isExternal}
        variant="link"
        tone="light"
        className="font-body text-body-md justify-self-start"
      >
        {project.title}
      </Button>

      {project.year && (
        <Text
          as="span"
          variant="body-sm"
          tone="light-muted"
          tabular
          className="hidden md:inline"
        >
          {project.year}
        </Text>
      )}

      {desktopMeta && (
        <Text
          as="span"
          variant="body-sm"
          tone="light-muted"
          className="hidden md:block md:col-span-2"
        >
          {desktopMeta}
        </Text>
      )}

      {mobileMeta && (
        <Text
          as="span"
          variant="body-sm"
          tone="light-muted"
          tabular
          className="md:hidden"
        >
          {mobileMeta}
        </Text>
      )}

      {description && (
        <Text
          as="p"
          variant="body-sm"
          tone="light-muted"
          className="md:col-span-2 max-w-prose text-pretty pt-xs line-clamp-3"
        >
          {description}
        </Text>
      )}
    </li>
  );
}
