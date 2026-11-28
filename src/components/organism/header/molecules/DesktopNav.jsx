import Button from "@/components/atoms/Button";

function isItemActive(item, pathname) {
  if (!item.matchPrefix || !pathname) return false;
  return pathname === item.matchPrefix || pathname.startsWith(`${item.matchPrefix}/`);
}

export default function DesktopNav({ items, pathname, tone = "dark" }) {
  return (
    <nav
      aria-label="Primary navigation"
      className="hidden md:flex items-baseline gap-nav-gap"
    >
      {items.map((item) => (
        <Button
          key={item.href}
          href={item.href}
          external={item.external}
          download={item.download}
          variant="primary"
          tone={tone}
          active={isItemActive(item, pathname)}
        >
          {item.label}
        </Button>
      ))}
    </nav>
  );
}
