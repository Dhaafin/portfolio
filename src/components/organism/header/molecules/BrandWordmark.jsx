import Link from "next/link";
import { SITE_BRAND } from "@/config/navigation.config";

export default function BrandWordmark({ onClick }) {
  return (
    <Link
      href={SITE_BRAND.href}
      onClick={onClick}
      className="font-headline text-headline-sm text-dark-on-surface focus-visible:outline focus-visible:outline-1 focus-visible:outline-dark-on-surface rounded-xs"
    >
      {SITE_BRAND.name}
    </Link>
  );
}
