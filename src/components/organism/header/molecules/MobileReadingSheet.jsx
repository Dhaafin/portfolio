"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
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
              <Link
                href={SITE_BRAND.href}
                onClick={onClose}
                className="font-headline text-headline-sm text-dark-on-surface focus-visible:outline focus-visible:outline-1 focus-visible:outline-dark-on-surface rounded-xs"
              >
                {SITE_BRAND.name}
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleCloseClick}
                className="cursor-pointer font-label text-label-md text-dark-muted hover:text-dark-on-surface transition-colors duration-150 ease-link-hover focus-visible:outline focus-visible:outline-1 focus-visible:outline-dark-on-surface rounded-xs"
              >
                Close
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="pt-section flex flex-col gap-xl">
              {items.map((item) => {
                const active = isItemActive(item, pathname);
                const className = [
                  "font-display text-display-lg-mobile transition-colors duration-150 ease-link-hover focus-visible:outline focus-visible:outline-1 focus-visible:outline-dark-on-surface rounded-xs self-start",
                  active
                    ? "text-dark-on-surface underline decoration-dark-outline underline-offset-4"
                    : "text-dark-on-surface hover:text-dark-muted",
                ].join(" ");

                if (item.external) {
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      download={item.download}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={onClose}
                      className={className}
                    >
                      {item.label}
                    </a>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={onClose}
                    className={className}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <p className="font-body text-body-sm text-dark-muted border-t border-dark-outline-variant pt-lg">
            {SITE_BRAND.colophon}
          </p>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
