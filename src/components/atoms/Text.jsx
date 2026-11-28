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

const LEGACY_FONT_CLASSES = {
  poppins: "font-poppins",
  inter: "font-inter",
  jost: "font-sans",
};

export default function Text({
  as: Component = "p",
  variant,
  tone,
  font,
  tabular = false,
  className = "",
  children,
  ...rest
}) {
  const classes = (
    variant
      ? [
          VARIANT_CLASSES[variant],
          tone ? TONE_CLASSES[tone] : "",
          tabular ? "tabular-nums" : "",
          className,
        ]
      : [
          "text-base leading-relaxed",
          LEGACY_FONT_CLASSES[font] || "font-sans",
          tone ? TONE_CLASSES[tone] : "",
          tabular ? "tabular-nums" : "",
          className,
        ]
  )
    .filter(Boolean)
    .join(" ");

  return (
    <Component className={classes} {...rest}>
      {children}
    </Component>
  );
}
