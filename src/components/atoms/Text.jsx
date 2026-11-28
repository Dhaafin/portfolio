const VARIANT_CLASSES = {
  display: "font-display text-display-lg-mobile md:text-display-lg text-balance",
  "display-mobile": "font-display text-display-lg-mobile",
  "headline-md": "font-headline text-headline-md",
  "headline-sm": "font-headline text-headline-sm",
  "body-lg": "font-body text-body-lg text-pretty",
  "body-md": "font-body text-body-md text-pretty",
  "body-sm": "font-body text-body-sm",
  label: "font-label text-label-md",
};

const TONE_CLASSES = {
  light: "text-light-on-surface",
  "light-muted": "text-light-muted",
  dark: "text-dark-on-surface",
  "dark-muted": "text-dark-muted",
  inherit: "",
};

export default function Text({
  as: Component = "p",
  variant = "body-md",
  tone,
  tabular = false,
  className = "",
  children,
  ...rest
}) {
  const classes = [
    VARIANT_CLASSES[variant] || VARIANT_CLASSES["body-md"],
    tone ? TONE_CLASSES[tone] : "",
    tabular ? "tabular-nums" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Component className={classes} {...rest}>
      {children}
    </Component>
  );
}
