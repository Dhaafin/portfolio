import Text from "@/components/atoms/Text";
import Button from "@/components/atoms/Button";

export default function AdminEmptyState({
  title,
  description,
  actionHref,
  actionLabel,
}) {
  return (
    <div className="border border-light-outline-variant bg-light-surface-container-low px-lg py-section flex flex-col items-start gap-md">
      <div className="flex flex-col gap-xs max-w-prose">
        {title && (
          <Text as="p" variant="headline-sm" tone="light">
            {title}
          </Text>
        )}
        {description && (
          <Text as="p" variant="body-md" tone="light-muted">
            {description}
          </Text>
        )}
      </div>

      {actionHref && actionLabel && (
        <Button href={actionHref} variant="solid" tone="light">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
