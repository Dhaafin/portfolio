"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import Text from "@/components/atoms/Text";
import Button from "@/components/atoms/Button";
import BrandWordmark from "./BrandWordmark";
import { SITE_BRAND } from "@/config/navigation.config";

const emptySubscribe = () => () => {};

function isItemActive(item, pathname) {
  if (!item.matchPrefix || !pathname) return false;
  return pathname === item.matchPrefix || pathname.startsWith(`${item.matchPrefix}/`);
}

export default function MobileReadingSheet({
  isOpen,
  onClose,
  items,
  pathname,
  returnFocusRef,
}) {
  const closeButtonRef = useRef(null);
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.lenis?.stop?.();
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        returnFocusRef?.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.lenis?.start?.();
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, returnFocusRef]);

  const handleCloseClick = () => {
    onClose();
    returnFocusRef?.current?.focus();
  };

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-reading-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
          className="fixed inset-0 z-[110] bg-dark-surface text-dark-on-surface px-lg flex flex-col justify-between pb-section"
        >
          <div>
            <div className="pt-xl pb-md border-b border-dark-outline-variant flex items-baseline justify-between">
              <BrandWordmark onClick={onClose} />
              <Button
                ref={closeButtonRef}
                variant="tertiary"
                tone="dark"
                onClick={handleCloseClick}
              >
                Close
              </Button>
            </div>

            <nav aria-label="Mobile navigation" className="pt-section flex flex-col gap-xl">
              {items.map((item) => {
                const active = isItemActive(item, pathname);
                return (
                  <Button
                    key={item.href}
                    href={item.href}
                    external={item.external}
                    download={item.download}
                    variant="sheet"
                    tone="dark"
                    active={active}
                    onClick={onClose}
                    className="self-start"
                  >
                    {item.label}
                  </Button>
                );
              })}
            </nav>
          </div>

          <Text
            as="p"
            variant="body-sm"
            tone="dark-muted"
            className="border-t border-dark-outline-variant pt-lg"
          >
            {SITE_BRAND.colophon}
          </Text>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
