import Link from "next/link";

function isItemActive(item, pathname) {
  if (!item.matchPrefix || !pathname) return false;
  return pathname === item.matchPrefix || pathname.startsWith(`${item.matchPrefix}/`);
}

export default function DesktopNav({ items, pathname }) {
  return (
    <nav
      aria-label="Primary navigation"
      className="hidden md:flex items-baseline gap-nav-gap"
    >
      {items.map((item) => {
        const active = isItemActive(item, pathname);
        const className = [
          "font-label text-label-md underline underline-offset-4 transition-colors duration-150 ease-link-hover focus-visible:outline focus-visible:outline-1 focus-visible:outline-dark-on-surface rounded-xs",
          active
            ? "text-dark-on-surface decoration-dark-outline"
            : "text-dark-muted hover:text-dark-on-surface decoration-transparent hover:decoration-dark-on-surface",
        ].join(" ");

        if (item.external) {
          return (
            <a
              key={item.href}
              href={item.href}
              download={item.download}
              target="_blank"
              rel="noopener noreferrer"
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
            className={className}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
