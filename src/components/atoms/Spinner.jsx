const SIZE_CLASSES = {
  xs: "w-3 h-3 border-[1.5px]",
  sm: "w-4 h-4 border-[1.5px]",
  md: "w-5 h-5 border-[1.5px]",
  lg: "w-7 h-7 border-2",
  xl: "w-10 h-10 border-2",
};

const TONE_CLASSES = {
  light: "border-light-outline-variant border-t-light-on-surface",
  dark: "border-dark-outline-variant border-t-dark-on-surface",
  muted: "border-light-outline-variant border-t-light-muted",
  /* Backwards-compatible aliases for /admin & chat */
  primary: "border-dark-outline-variant border-t-dark-on-surface",
  white: "border-white/15 border-t-white",
  black: "border-light-outline-variant border-t-light-on-surface",
};

export default function Spinner({
  size = "md",
  tone,
  color = "primary",
  className = "",
}) {
  const resolvedTone = tone || color;
  const classes = [
    "inline-block rounded-full animate-spin",
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    TONE_CLASSES[resolvedTone] || TONE_CLASSES.light,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <span role="status" aria-label="Loading" className={classes} />;
}
