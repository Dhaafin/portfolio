import Text from "@/components/atoms/Text";
import Button from "@/components/atoms/Button";

export default function AdminPageHeader({
  title,
  description,
  meta,
  actions,
  backHref,
  backLabel = "Back",
}) {
  return (
    <header className="flex flex-col gap-md pb-lg border-b border-light-outline-variant">
      {backHref && (
        <div>
          <Button
            href={backHref}
            variant="tertiary"
            tone="light"
            size="sm"
            className="gap-xs"
          >
            <span aria-hidden="true">←</span>
            <span>{backLabel}</span>
          </Button>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-lg">
        <div className="flex flex-col gap-xs max-w-prose">
          <Text as="h1" variant="display" tone="light">
            {title}
          </Text>

          {description && (
            <Text as="p" variant="body-md" tone="light-muted">
              {description}
            </Text>
          )}

          {meta && (
            <Text
              as="p"
              variant="body-sm"
              tone="light-muted"
              tabular
              className="pt-xs"
            >
              {meta}
            </Text>
          )}
        </div>

        {actions && (
          <div className="flex flex-wrap items-center gap-sm shrink-0">
            {actions}
          </div>
        )}
      </div>
    </header>
  );
}
