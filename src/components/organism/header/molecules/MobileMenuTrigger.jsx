export default function MobileMenuTrigger({ isOpen, onOpen, buttonRef }) {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onOpen}
      aria-expanded={isOpen}
      aria-controls="mobile-reading-sheet"
      className="md:hidden cursor-pointer font-label text-label-md text-dark-muted hover:text-dark-on-surface transition-colors duration-150 ease-link-hover focus-visible:outline focus-visible:outline-1 focus-visible:outline-dark-on-surface rounded-xs"
    >
      Menu
    </button>
  );
}
