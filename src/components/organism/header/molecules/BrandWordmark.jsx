import Link from "next/link";
import Text from "@/components/atoms/Text";
import { SITE_BRAND } from "@/config/navigation.config";

export default function BrandWordmark({ onClick }) {
  return (
    <Link
      href={SITE_BRAND.href}
      onClick={onClick}
      className="focus-visible:outline focus-visible:outline-1 focus-visible:outline-dark-on-surface rounded-xs"
    >
      <Text as="span" variant="headline-sm" tone="dark">
        {SITE_BRAND.name}
      </Text>
    </Link>
  );
}
