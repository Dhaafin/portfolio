"use client";

import { usePathname } from "next/navigation";
import { SITE_BRAND } from "@/config/navigation.config";

export default function SiteFooter() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) return null;

  const year = new Date().getFullYear();

  return (
    <div className="bg-light-surface text-light-on-surface px-md md:px-xl">
      <div className="w-full max-w-reading-max mx-auto">
        <footer className="pt-lg pb-section border-t border-light-outline-variant flex items-baseline justify-between gap-md">
          <span className="font-body text-body-sm text-light-muted">
            {SITE_BRAND.colophon}
          </span>
          <span className="font-body text-body-sm text-light-muted tabular-nums">
            {SITE_BRAND.name}, {year}
          </span>
        </footer>
      </div>
    </div>
  );
}
