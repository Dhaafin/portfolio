import Link from "next/link";

function formatProjectDescription(description) {
  if (!description) return "";
  return description
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.replace(/^\s*[-•]\s*/, "").trim())
    .filter(Boolean)
    .join(" · ")
    .replace(/\s+/g, " ")
    .trim();
}

export default function ProjectEditorialItem({ project }) {
  const href = project.demo_url || project.github_url || "/projects";
  const isExternal = Boolean(project.demo_url || project.github_url);
  const desktopMeta = [project.role, project.project_type]
    .filter(Boolean)
    .join(" · ");
  const mobileMeta = [project.year, project.role, project.project_type]
    .filter(Boolean)
    .join(" · ");
  const description = formatProjectDescription(project.description);

  const linkClassName =
    "font-body text-body-md text-light-on-surface underline decoration-light-outline hover:decoration-light-on-surface underline-offset-4 transition-colors duration-150 ease-link-hover focus-visible:outline focus-visible:outline-1 focus-visible:outline-light-on-surface rounded-xs justify-self-start";

  return (
    <li className="grid grid-cols-1 md:grid-cols-[1fr_auto] md:gap-x-lg gap-y-xs items-baseline">
      {isExternal ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClassName}
        >
          {project.title}
        </a>
      ) : (
        <Link href={href} className={linkClassName}>
          {project.title}
        </Link>
      )}

      {project.year && (
        <span className="hidden md:inline font-body text-body-sm text-light-muted tabular-nums">
          {project.year}
        </span>
      )}

      {desktopMeta && (
        <span className="hidden md:block font-body text-body-sm text-light-muted md:col-span-2">
          {desktopMeta}
        </span>
      )}

      {mobileMeta && (
        <span className="md:hidden font-body text-body-sm text-light-muted tabular-nums">
          {mobileMeta}
        </span>
      )}

      {description && (
        <p className="font-body text-body-sm text-light-muted md:col-span-2 max-w-prose text-pretty pt-xs line-clamp-3">
          {description}
        </p>
      )}
    </li>
  );
}
