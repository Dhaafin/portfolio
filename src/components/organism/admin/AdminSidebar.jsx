"use client";

import { useState, useEffect, useCallback } from "react";
import { useFormStatus } from "react-dom";
import { usePathname } from "next/navigation";
import { ADMIN_NAV_ITEMS } from "@/config/navigation.config";
import Text from "@/components/atoms/Text";
import Button from "@/components/atoms/Button";
import Spinner from "@/components/atoms/Spinner";
import BrandWordmark from "@/components/organism/header/molecules/BrandWordmark";

function isAdminItemActive(item, pathname) {
  if (!pathname) return false;
  if (item.exact) return pathname === item.href;
  if (!item.matchPrefix) return pathname === item.href;
  return (
    pathname === item.matchPrefix ||
    pathname.startsWith(`${item.matchPrefix}/`)
  );
}

function SignOutButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      variant="outline"
      tone="dark"
      disabled={pending}
      className="w-full gap-sm"
    >
      {pending ? (
        <>
          <Spinner size="xs" tone="dark" />
          <span>Signing out...</span>
        </>
      ) : (
        "Sign out"
      )}
    </Button>
  );
}

export default function AdminSidebar({ logoutAction }) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const openSidebar = useCallback(() => setIsOpen(true), []);
  const closeSidebar = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeSidebar();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeSidebar]);

  return (
    <>
      {/* Mobile Top Bar */}
      <header className="md:hidden shrink-0 bg-dark-surface text-dark-on-surface border-b border-dark-outline-variant px-md py-md flex items-baseline justify-between">
        <div className="flex items-baseline gap-sm">
          <BrandWordmark href="/admin" tone="dark" onClick={closeSidebar} />
          <Text as="span" variant="body-sm" tone="dark-muted">
            Portfolio desk
          </Text>
        </div>

        <Button
          variant="tertiary"
          tone="dark"
          onClick={openSidebar}
          aria-expanded={isOpen}
          aria-controls="admin-sidebar"
        >
          Menu
        </Button>
      </header>

      {/* Sidebar Drawer (Mobile) / Static Rail (Desktop) */}
      <aside
        id="admin-sidebar"
        aria-label="Portfolio desk sidebar"
        className={`fixed inset-y-0 left-0 z-[90] w-64 bg-dark-surface text-dark-on-surface border-r border-dark-outline-variant flex flex-col px-lg py-xl shrink-0 transition-transform duration-200 ease-sheet-enter md:translate-x-0 md:sticky md:top-0 md:h-screen ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div className="pb-lg mb-lg border-b border-dark-outline-variant flex items-start justify-between gap-sm">
          <div className="flex flex-col gap-xs">
            <BrandWordmark href="/admin" tone="dark" onClick={closeSidebar} />
            <Text as="p" variant="body-sm" tone="dark-muted">
              Portfolio desk
            </Text>
          </div>

          <Button
            variant="tertiary"
            tone="dark"
            onClick={closeSidebar}
            className="md:hidden"
          >
            Close
          </Button>
        </div>

        {/* Navigation */}
        <nav
          aria-label="Admin navigation"
          className="flex-1 flex flex-col gap-xs overflow-y-auto"
        >
          {ADMIN_NAV_ITEMS.map((item) => (
            <Button
              key={item.href}
              href={item.href}
              variant="nav"
              tone="dark"
              active={isAdminItemActive(item, pathname)}
              onClick={closeSidebar}
            >
              {item.label}
            </Button>
          ))}
        </nav>

        {/* Footer Actions */}
        <div className="mt-auto pt-lg border-t border-dark-outline-variant flex flex-col gap-sm">
          <Button
            href="/"
            variant="solid"
            tone="dark"
            onClick={closeSidebar}
            className="w-full"
          >
            Back to site
          </Button>

          <form action={logoutAction}>
            <SignOutButton />
          </form>
        </div>
      </aside>

      {/* Mobile Scrim */}
      {isOpen && (
        <div
          onClick={closeSidebar}
          aria-hidden="true"
          className="fixed inset-0 z-[80] bg-dark-surface/75 md:hidden"
        />
      )}
    </>
  );
}
