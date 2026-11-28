import Link from "next/link";
import Text from "@/components/atoms/Text";
import { SITE_BRAND } from "@/config/navigation.config";

export default function BrandWordmark({
  tone = "dark",
  href = SITE_BRAND.href,
  label = SITE_BRAND.name,
  onClick,
}) {
  const focusClass =
    tone === "light"
      ? "focus-visible:outline-light-on-surface"
      : "focus-visible:outline-dark-on-surface";

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`focus-visible:outline focus-visible:outline-1 rounded-xs ${focusClass}`}
    >
      <Text as="span" variant="headline-sm" tone={tone}>
        {label}
      </Text>
    </Link>
  );
}
