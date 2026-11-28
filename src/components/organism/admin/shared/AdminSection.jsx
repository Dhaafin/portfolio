import Text from "@/components/atoms/Text";

export default function AdminSection({
  id,
  title,
  description,
  action,
  children,
  className = "",
}) {
  const headingId = id ? `${id}-heading` : undefined;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={["flex flex-col gap-md", className].filter(Boolean).join(" ")}
    >
      {(title || description || action) && (
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-xs">
          <div className="flex flex-col gap-xs">
            {title && (
              <Text as="h2" id={headingId} variant="headline-sm" tone="light">
                {title}
              </Text>
            )}
            {description && (
              <Text as="p" variant="body-sm" tone="light-muted">
                {description}
              </Text>
            )}
          </div>

          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}

      {children}
    </section>
  );
}
