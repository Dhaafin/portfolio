import Link from "next/link";

const BASE_CLASSES =
  "inline-flex transition-colors duration-150 ease-link-hover focus-visible:outline focus-visible:outline-1";

const FOCUS_BY_TONE = {
  dark: "focus-visible:outline-dark-on-surface",
  light: "focus-visible:outline-light-on-surface",
  danger: "focus-visible:outline-[#8B2626]",
};

const BOX_SIZE_CLASSES = {
  md: "h-11 px-lg text-label-md",
  sm: "h-9 px-md text-body-sm",
};

function joinClasses(...parts) {
  return parts.filter(Boolean).join(" ");
}

function getVariantClasses({ variant, tone, active, size }) {
  const isDark = tone === "dark";
  const isDanger = tone === "danger";
  const boxSize = BOX_SIZE_CLASSES[size] || BOX_SIZE_CLASSES.md;

  if (variant === "primary") {
    return joinClasses(
      "items-baseline rounded-xs font-label text-label-md underline underline-offset-4",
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
      "items-baseline rounded-xs font-label",
      size === "sm" ? "text-body-sm" : "text-label-md",
      isDanger
        ? "text-[#8B2626] hover:text-[#5F1717]"
        : isDark
          ? "text-dark-muted hover:text-dark-on-surface"
          : "text-light-muted hover:text-light-on-surface"
    );
  }

  if (variant === "link") {
    return joinClasses(
      "items-baseline rounded-xs underline underline-offset-4",
      isDanger
        ? "text-[#8B2626] decoration-[#8B2626]/40 hover:decoration-[#8B2626]"
        : isDark
          ? "text-dark-on-surface decoration-dark-outline hover:decoration-dark-on-surface"
          : "text-light-on-surface decoration-light-outline hover:decoration-light-on-surface"
    );
  }

  if (variant === "link-muted") {
    return joinClasses(
      "items-baseline rounded-xs underline underline-offset-4",
      isDark
        ? "text-dark-muted hover:text-dark-on-surface decoration-dark-outline hover:decoration-dark-on-surface"
        : "text-light-muted hover:text-light-on-surface decoration-light-outline hover:decoration-light-on-surface"
    );
  }

  if (variant === "sheet") {
    return joinClasses(
      "items-baseline rounded-xs font-display text-display-lg-mobile",
      active
        ? "text-dark-on-surface underline decoration-dark-outline underline-offset-4"
        : "text-dark-on-surface hover:text-dark-muted"
    );
  }

  if (variant === "solid") {
    return joinClasses(
      "justify-center items-center font-label rounded-none",
      boxSize,
      isDanger
        ? "bg-[#8B2626] text-light-on-primary hover:opacity-90"
        : isDark
          ? "bg-dark-primary text-dark-on-primary hover:opacity-90"
          : "bg-light-primary text-light-on-primary hover:opacity-90"
    );
  }

  if (variant === "outline") {
    return joinClasses(
      "justify-center items-center font-label rounded-none border",
      boxSize,
      isDanger
        ? "border-[#8B2626]/40 text-[#8B2626] hover:border-[#8B2626] hover:bg-light-surface-container-low"
        : isDark
          ? "border-dark-outline-variant text-dark-muted hover:text-dark-on-surface hover:border-dark-outline hover:bg-dark-surface-container-low"
          : "border-light-outline-variant text-light-muted hover:text-light-on-surface hover:border-light-outline hover:bg-light-surface-container-low"
    );
  }

  if (variant === "nav") {
    return joinClasses(
      "w-full items-center px-md py-sm font-label text-label-md rounded-none border-l-2",
      active
        ? isDark
          ? "border-dark-on-surface bg-dark-surface-container-low text-dark-on-surface"
          : "border-light-on-surface bg-light-surface-container-low text-light-on-surface"
        : isDark
          ? "border-transparent text-dark-muted hover:text-dark-on-surface hover:bg-dark-surface-container-low"
          : "border-transparent text-light-muted hover:text-light-on-surface hover:bg-light-surface-container-low"
    );
  }

  return "";
}

export default function Button({
  variant = "primary",
  tone = "light",
  size = "md",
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
    getVariantClasses({ variant, tone, active, size }),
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
