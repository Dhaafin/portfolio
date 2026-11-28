import Link from "next/link";

export default function EditorialSectionLink({ href, label = "Read more" }) {
  return (
    <div className="pt-xs">
      <Link
        href={href}
        className="inline-flex items-baseline gap-xs font-label text-label-md text-light-muted hover:text-light-on-surface underline decoration-light-outline hover:decoration-light-on-surface underline-offset-4 transition-colors duration-150 ease-link-hover focus-visible:outline focus-visible:outline-1 focus-visible:outline-light-on-surface rounded-xs"
      >
        <span>{label}</span>
        <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
