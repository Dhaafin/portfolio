"use client";

import { useState, useRef, useCallback } from "react";
import { usePathname } from "next/navigation";
import { PRIMARY_NAV_ITEMS } from "@/config/navigation.config";
import Button from "@/components/atoms/Button";
import BrandWordmark from "./molecules/BrandWordmark";
import DesktopNav from "./molecules/DesktopNav";
import MobileMenuTrigger from "./molecules/MobileMenuTrigger";
import MobileReadingSheet from "./molecules/MobileReadingSheet";

const SURFACE_STYLES = {
  dark: {
    wrapper: "bg-dark-surface text-dark-on-surface",
    border: "border-dark-outline-variant",
    defaultTone: "dark",
  },
  paper: {
    wrapper: "bg-light-surface text-light-on-surface",
    border: "border-light-outline-variant",
    defaultTone: "light",
  },
  "paper-dim": {
    wrapper: "bg-light-surface-container-low text-light-on-surface",
    border: "border-light-outline-variant",
    defaultTone: "light",
  },
};

export default function SiteHeader({
  surface,
  tone,
  showNav,
  rightSlot,
}) {
  const pathname = usePathname();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const triggerRef = useRef(null);

  const handleOpen = useCallback(() => setIsSheetOpen(true), []);
  const handleClose = useCallback(() => setIsSheetOpen(false), []);

  const isAdminLogin = pathname === "/admin/login";
  const isAdminDashboard = pathname?.startsWith("/admin") && !isAdminLogin;

  if (isAdminDashboard) return null;

  const resolvedSurface = surface || (isAdminLogin ? "paper-dim" : "dark");
  const surfaceConfig = SURFACE_STYLES[resolvedSurface] || SURFACE_STYLES.dark;
  const resolvedTone = tone || surfaceConfig.defaultTone;
  const shouldShowNav = showNav ?? !isAdminLogin;

  const resolvedRightSlot =
    rightSlot !== undefined
      ? rightSlot
      : isAdminLogin ? (
          <Button href="/" variant="tertiary" tone={resolvedTone}>
            ← Back to site
          </Button>
        ) : null;

  return (
    <div className={`${surfaceConfig.wrapper} px-md md:px-xl`}>
      <div className="w-full max-w-reading-max mx-auto">
        <header
          className={`pt-xl pb-md md:pt-header-top md:pb-lg border-b ${surfaceConfig.border} flex items-baseline justify-between`}
        >
          <BrandWordmark tone={resolvedTone} />

          {shouldShowNav ? (
            <>
              <DesktopNav
                items={PRIMARY_NAV_ITEMS}
                pathname={pathname}
                tone={resolvedTone}
              />
              <MobileMenuTrigger
                isOpen={isSheetOpen}
                onOpen={handleOpen}
                buttonRef={triggerRef}
                tone={resolvedTone}
              />
            </>
          ) : (
            resolvedRightSlot
          )}
        </header>
      </div>

      {shouldShowNav && (
        <MobileReadingSheet
          isOpen={isSheetOpen}
          onClose={handleClose}
          items={PRIMARY_NAV_ITEMS}
          pathname={pathname}
          returnFocusRef={triggerRef}
        />
      )}
    </div>
  );
}
