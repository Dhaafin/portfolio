import Link from "next/link";
import Text from "@/components/atoms/Text";
import Button from "@/components/atoms/Button";
import { formatEditorialDescription } from "@/lib/editorialFormatters";

export default function ProjectRow({ project }) {
  const readHref = `/projects/${project.id}`;
  const firstGithubUrl = project.github_url
    ? project.github_url
        .split(",")
        .map((url) => url.trim())
        .filter(Boolean)[0]
    : null;
  const meta = [project.role, project.project_type].filter(Boolean).join(" · ");
  const description = formatEditorialDescription(project.description);

  return (
    <li className="border-b border-light-outline-variant">
      <article className="group grid grid-cols-1 md:grid-cols-[120px_1fr] md:gap-lg items-baseline py-lg md:py-xl md:px-md md:-mx-md hover:bg-light-surface-container-low transition-colors duration-150 ease-link-hover">
        {project.year ? (
          <Text
            as="span"
            variant="body-sm"
            tone="light-muted"
            tabular
            className="hidden md:inline"
          >
            {project.year}
          </Text>
        ) : (
          <span className="hidden md:inline" aria-hidden="true" />
        )}

        <div className="flex flex-col gap-xs min-w-0">
          <div className="flex items-baseline justify-between gap-md">
            <Text as="h2" variant="headline-md" tone="light">
              <Link
                href={readHref}
                className="group-hover:underline decoration-light-outline underline-offset-4 focus-visible:outline focus-visible:outline-1 focus-visible:outline-light-on-surface rounded-xs"
              >
                {project.title}
              </Link>
            </Text>

            {project.year && (
              <Text
                as="span"
                variant="body-sm"
                tone="light-muted"
                tabular
                className="md:hidden shrink-0"
              >
                {project.year}
              </Text>
            )}
          </div>

          {description && (
            <Text as="p" variant="body-md" tone="light" className="max-w-prose">
              {description}
            </Text>
          )}

          <div className="flex flex-wrap items-baseline justify-between gap-x-lg gap-y-xs pt-xs">
            {meta && (
              <Text as="span" variant="body-sm" tone="light-muted">
                {meta}
              </Text>
            )}

            <div className="flex items-baseline gap-md">
              <Button
                href={readHref}
                variant="link"
                tone="light"
                className="font-label text-body-sm"
              >
                Read →
              </Button>
              {project.demo_url && (
                <Button
                  href={project.demo_url}
                  external
                  variant="link-muted"
                  tone="light"
                  className="font-label text-body-sm"
                >
                  Live ↗
                </Button>
              )}
              {firstGithubUrl && (
                <Button
                  href={firstGithubUrl}
                  external
                  variant="link-muted"
                  tone="light"
                  className="font-label text-body-sm"
                >
                  Source ↗
                </Button>
              )}
            </div>
          </div>
        </div>
      </article>
    </li>
  );
}
