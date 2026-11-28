import { formatEditorialDescription } from "@/lib/editorialFormatters";

export default function EditorialProjectRow({ project }) {
  const primaryHref = project.demo_url || project.github_url || null;
  const meta = [project.role, project.project_type].filter(Boolean).join(" · ");
  const description = formatEditorialDescription(project.description);

  const linkClassName =
    "font-label text-body-sm text-light-muted hover:text-light-on-surface underline decoration-light-outline hover:decoration-light-on-surface underline-offset-4 transition-colors duration-150 ease-link-hover focus-visible:outline focus-visible:outline-1 focus-visible:outline-light-on-surface rounded-xs";

  return (
    <li className="border-b border-light-outline-variant">
      <article className="group grid grid-cols-1 md:grid-cols-[120px_1fr] md:gap-lg items-baseline py-lg md:py-xl md:px-md md:-mx-md hover:bg-light-surface-container-low transition-colors duration-150 ease-link-hover">
        {project.year ? (
          <span className="hidden md:inline font-body text-body-sm text-light-muted tabular-nums">
            {project.year}
          </span>
        ) : (
          <span className="hidden md:inline" aria-hidden="true" />
        )}

        <div className="flex flex-col gap-xs min-w-0">
          <div className="flex items-baseline justify-between gap-md">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              {primaryHref ? (
                <a
                  href={primaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group-hover:underline decoration-light-outline underline-offset-4 focus-visible:outline focus-visible:outline-1 focus-visible:outline-light-on-surface rounded-xs"
                >
                  {project.title}
                </a>
              ) : (
                project.title
              )}
            </h2>

            {project.year && (
              <span className="md:hidden font-body text-body-sm text-light-muted tabular-nums shrink-0">
                {project.year}
              </span>
            )}
          </div>

          {description && (
            <p className="font-body text-body-md text-light-on-surface max-w-prose text-pretty">
              {description}
            </p>
          )}

          <div className="flex flex-wrap items-baseline justify-between gap-x-lg gap-y-xs pt-xs">
            {meta && (
              <span className="font-body text-body-sm text-light-muted">
                {meta}
              </span>
            )}

            {(project.demo_url || project.github_url) && (
              <div className="flex items-baseline gap-md">
                {project.demo_url && (
                  <a
                    href={project.demo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClassName}
                  >
                    Live ↗
                  </a>
                )}
                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClassName}
                  >
                    Source ↗
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </article>
    </li>
  );
}
