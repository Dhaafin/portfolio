import Text from "@/components/atoms/Text";

function joinClasses(...parts) {
  return parts.filter(Boolean).join(" ");
}

export default function Textarea({
  id,
  label,
  hint,
  error,
  tone = "light",
  rows = 4,
  className = "",
  wrapperClassName = "",
  ...rest
}) {
  const isDark = tone === "dark";

  const borderClasses = error
    ? "border-[#8B2626] focus:border-[#8B2626]"
    : isDark
      ? "border-dark-outline-variant focus:border-dark-on-surface"
      : "border-light-outline-variant focus:border-light-on-surface";

  const textareaClasses = joinClasses(
    "w-full border p-md font-body text-body-md transition-colors duration-150 ease-link-hover rounded-none focus:outline-none",
    isDark
      ? "bg-dark-surface-container-low text-dark-on-surface placeholder:text-dark-muted"
      : "bg-light-surface text-light-on-surface placeholder:text-light-muted/60",
    borderClasses,
    className
  );

  return (
    <div className={joinClasses("flex flex-col gap-sm", wrapperClassName)}>
      {label && (
        <Text
          as="label"
          htmlFor={id}
          variant="body-sm"
          tone={isDark ? "dark-muted" : "light-muted"}
        >
          {label}
        </Text>
      )}
      <textarea
        id={id}
        rows={rows}
        aria-invalid={error ? "true" : undefined}
        data-lenis-prevent
        className={textareaClasses}
        {...rest}
      />
      {hint && !error && (
        <Text
          as="p"
          variant="body-sm"
          tone={isDark ? "dark-muted" : "light-muted"}
        >
          {hint}
        </Text>
      )}
      {error && (
        <Text as="p" variant="body-sm" className="text-[#8B2626]">
          {error}
        </Text>
      )}
    </div>
  );
}
