"use client";

import { usePathname } from "next/navigation";
import Text from "@/components/atoms/Text";
import { SITE_BRAND } from "@/config/navigation.config";

export default function SiteFooter() {
  const pathname = usePathname();

  const isAdminDashboard =
    pathname?.startsWith("/admin") && pathname !== "/admin/login";

  if (isAdminDashboard) return null;

  const year = new Date().getFullYear();

  return (
    <div className="bg-light-surface text-light-on-surface px-md md:px-xl">
      <div className="w-full max-w-reading-max mx-auto">
        <footer className="pt-lg pb-section border-t border-light-outline-variant flex items-baseline justify-between gap-md">
          <Text as="span" variant="body-sm" tone="light-muted">
            {SITE_BRAND.colophon}
          </Text>
          <Text as="span" variant="body-sm" tone="light-muted" tabular>
            {SITE_BRAND.name}, {year}
          </Text>
        </footer>
      </div>
    </div>
  );
}
