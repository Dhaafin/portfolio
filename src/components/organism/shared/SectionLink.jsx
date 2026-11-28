import Button from "@/components/atoms/Button";

export default function SectionLink({ href, label = "Read more" }) {
  return (
    <div className="pt-xs">
      <Button
        href={href}
        variant="link-muted"
        tone="light"
        className="gap-xs font-label text-label-md"
      >
        <span>{label}</span>
        <span aria-hidden="true">→</span>
      </Button>
    </div>
  );
}
