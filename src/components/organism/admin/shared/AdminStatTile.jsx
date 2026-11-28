import Link from "next/link";
import Text from "@/components/atoms/Text";
import Button from "@/components/atoms/Button";

export default function AdminStatTile({
  label,
  value,
  detail,
  href,
  actionLabel,
  actionHref,
}) {
  return (
    <div className="border-r border-b border-light-outline-variant p-lg bg-light-surface hover:bg-light-surface-container-low transition-colors duration-150 ease-link-hover flex flex-col justify-between gap-lg">
      <div className="flex items-baseline justify-between gap-sm">
        <Text as="span" variant="body-sm" tone="light-muted">
          {label}
        </Text>

        {actionHref && actionLabel && (
          <Button
            href={actionHref}
            variant="link-muted"
            tone="light"
            className="font-label text-body-sm shrink-0"
          >
            {actionLabel}
          </Button>
        )}
      </div>

      <div className="flex flex-col gap-xs">
        {href ? (
          <Link
            href={href}
            className="self-start group focus-visible:outline focus-visible:outline-1 focus-visible:outline-light-on-surface rounded-xs"
          >
            <Text
              as="span"
              variant="display"
              tone="light"
              tabular
              className="group-hover:underline decoration-light-outline underline-offset-4"
            >
              {value}
            </Text>
          </Link>
        ) : (
          <Text as="span" variant="display" tone="light" tabular>
            {value}
          </Text>
        )}

        {detail && (
          <Text as="p" variant="body-sm" tone="light-muted" tabular>
            {detail}
          </Text>
        )}
      </div>
    </div>
  );
}
