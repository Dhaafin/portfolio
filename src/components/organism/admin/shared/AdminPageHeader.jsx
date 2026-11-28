import Text from "@/components/atoms/Text";

export default function AdminPageHeader({ title, description, meta, actions }) {
  return (
    <header className="flex flex-col md:flex-row md:items-end justify-between gap-lg pb-lg border-b border-light-outline-variant">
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
    </header>
  );
}
