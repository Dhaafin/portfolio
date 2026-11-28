import Button from "@/components/atoms/Button";

export default function MobileMenuTrigger({ isOpen, onOpen, buttonRef }) {
  return (
    <Button
      ref={buttonRef}
      variant="tertiary"
      tone="dark"
      onClick={onOpen}
      aria-expanded={isOpen}
      aria-controls="mobile-reading-sheet"
      className="md:hidden"
    >
      Menu
    </Button>
  );
}
