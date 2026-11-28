"use client";

import { usePathname } from "next/navigation";

const EDITORIAL_EXACT_ROUTES = new Set(["/admin"]);
const EDITORIAL_PREFIX_ROUTES = [];

function isEditorialAdminRoute(pathname) {
  if (!pathname) return false;
  if (EDITORIAL_EXACT_ROUTES.has(pathname)) return true;
  return EDITORIAL_PREFIX_ROUTES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

export default function AdminCanvas({ children }) {
  const pathname = usePathname();
  const isEditorial = isEditorialAdminRoute(pathname);

  if (isEditorial) {
    return (
      <main
        data-lenis-prevent
        className="flex-1 min-h-0 md:h-screen overflow-y-auto bg-light-surface text-light-on-surface px-md py-xl sm:px-xl md:px-section md:py-section"
      >
        <div className="w-full max-w-reading-max mx-auto">{children}</div>
      </main>
    );
  }

  return (
    <main
      data-lenis-prevent
      className="flex-1 min-h-0 md:h-screen overflow-y-auto bg-[#07090E] text-foreground p-6 sm:p-10 md:p-12"
    >
      <div className="max-w-5xl mx-auto">{children}</div>
    </main>
  );
}
