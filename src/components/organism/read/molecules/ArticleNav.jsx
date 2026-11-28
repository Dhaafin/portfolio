import Button from "@/components/atoms/Button";

export default function ArticleNav({
  backHref = "/projects",
  backLabel = "Back to index",
  nextItem,
}) {
  return (
    <nav
      aria-label="Article navigation"
      className="pt-lg border-t border-light-outline-variant flex flex-wrap items-baseline justify-between gap-lg"
    >
      <Button
        href={backHref}
        variant="tertiary"
        tone="light"
        className="gap-xs"
      >
        <span aria-hidden="true">←</span>
        <span>{backLabel}</span>
      </Button>

      {nextItem && (
        <Button
          href={nextItem.href}
          variant="link"
          tone="light"
          className="font-label text-label-md gap-xs"
        >
          <span>Next: {nextItem.title}</span>
          <span aria-hidden="true">→</span>
        </Button>
      )}
    </nav>
  );
}
