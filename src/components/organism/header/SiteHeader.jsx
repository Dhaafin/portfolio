"use client";

import { useState, useRef, useCallback } from "react";
import { usePathname } from "next/navigation";
import { PRIMARY_NAV_ITEMS } from "@/config/navigation.config";
import BrandWordmark from "./molecules/BrandWordmark";
import DesktopNav from "./molecules/DesktopNav";
import MobileMenuTrigger from "./molecules/MobileMenuTrigger";
import MobileReadingSheet from "./molecules/MobileReadingSheet";

export default function SiteHeader() {
  const pathname = usePathname();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const triggerRef = useRef(null);

  const handleOpen = useCallback(() => setIsSheetOpen(true), []);
  const handleClose = useCallback(() => setIsSheetOpen(false), []);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <div className="bg-dark-surface text-dark-on-surface px-md md:px-xl">
      <div className="w-full max-w-reading-max mx-auto">
        <header className="pt-xl pb-md md:pt-header-top md:pb-lg border-b border-dark-outline-variant flex items-baseline justify-between">
          <BrandWordmark />
          <DesktopNav items={PRIMARY_NAV_ITEMS} pathname={pathname} />
          <MobileMenuTrigger
            isOpen={isSheetOpen}
            onOpen={handleOpen}
            buttonRef={triggerRef}
          />
        </header>
      </div>

      <MobileReadingSheet
        isOpen={isSheetOpen}
        onClose={handleClose}
        items={PRIMARY_NAV_ITEMS}
        pathname={pathname}
        returnFocusRef={triggerRef}
      />
    </div>
  );
}
