import Link from "next/link";

const BASE_CLASSES =
  "inline-flex items-baseline transition-colors duration-150 ease-link-hover rounded-xs focus-visible:outline focus-visible:outline-1";

const FOCUS_BY_TONE = {
  dark: "focus-visible:outline-dark-on-surface",
  light: "focus-visible:outline-light-on-surface",
};

function joinClasses(...parts) {
  return parts.filter(Boolean).join(" ");
}

function getVariantClasses({ variant, tone, active }) {
  const isDark = tone === "dark";

  if (variant === "primary") {
    return joinClasses(
      "font-label text-label-md underline underline-offset-4",
      active
        ? isDark
          ? "text-dark-on-surface decoration-dark-outline"
          : "text-light-on-surface decoration-light-outline"
        : isDark
          ? "text-dark-muted hover:text-dark-on-surface decoration-transparent hover:decoration-dark-on-surface"
          : "text-light-muted hover:text-light-on-surface decoration-transparent hover:decoration-light-on-surface"
    );
  }

  if (variant === "tertiary") {
    return joinClasses(
      "font-label text-label-md",
      isDark
        ? "text-dark-muted hover:text-dark-on-surface"
        : "text-light-muted hover:text-light-on-surface"
    );
  }

  if (variant === "link") {
    return joinClasses(
      "underline underline-offset-4",
      isDark
        ? "text-dark-on-surface decoration-dark-outline hover:decoration-dark-on-surface"
        : "text-light-on-surface decoration-light-outline hover:decoration-light-on-surface"
    );
  }

  if (variant === "link-muted") {
    return joinClasses(
      "underline underline-offset-4",
      isDark
        ? "text-dark-muted hover:text-dark-on-surface decoration-dark-outline hover:decoration-dark-on-surface"
        : "text-light-muted hover:text-light-on-surface decoration-light-outline hover:decoration-light-on-surface"
    );
  }

  if (variant === "sheet") {
    return joinClasses(
      "font-display text-display-lg-mobile",
      active
        ? "text-dark-on-surface underline decoration-dark-outline underline-offset-4"
        : "text-dark-on-surface hover:text-dark-muted"
    );
  }

  return "";
}

export default function Button({
  variant = "primary",
  tone = "light",
  active = false,
  href,
  external = false,
  download,
  className = "",
  children,
  type = "button",
  ...rest
}) {
  const classes = joinClasses(
    BASE_CLASSES,
    FOCUS_BY_TONE[tone] || FOCUS_BY_TONE.light,
    getVariantClasses({ variant, tone, active }),
    !href ? "cursor-pointer disabled:cursor-not-allowed disabled:opacity-40" : "",
    className
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          download={download}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...rest}
        >
          {children}
        </a>
      );
    }

    return (
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        className={classes}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      aria-current={active ? "page" : undefined}
      className={classes}
      {...rest}
    >
      {children}
    </button>
  );
}
