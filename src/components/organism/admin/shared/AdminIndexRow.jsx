import Link from "next/link";
import Text from "@/components/atoms/Text";

export default function AdminIndexRow({ title, description, meta, href }) {
  return (
    <li className="border-b border-light-outline-variant">
      <Link
        href={href}
        className="group grid grid-cols-1 md:grid-cols-[200px_1fr_auto] items-baseline gap-xs md:gap-lg py-md md:py-lg md:px-md md:-mx-md hover:bg-light-surface-container-low transition-colors duration-150 ease-link-hover focus-visible:outline focus-visible:outline-1 focus-visible:outline-light-on-surface rounded-xs"
      >
        <Text
          as="span"
          variant="headline-sm"
          tone="light"
          className="group-hover:underline decoration-light-outline underline-offset-4"
        >
          {title}
        </Text>

        {description && (
          <Text as="span" variant="body-md" tone="light-muted">
            {description}
          </Text>
        )}

        <Text
          as="span"
          variant="body-sm"
          tone="light-muted"
          tabular
          className="md:text-right shrink-0 group-hover:text-light-on-surface transition-colors duration-150 ease-link-hover"
        >
          {meta ? `${meta} →` : "Open →"}
        </Text>
      </Link>
    </li>
  );
}
