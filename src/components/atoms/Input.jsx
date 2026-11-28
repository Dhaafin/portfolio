import Text from "@/components/atoms/Text";

function joinClasses(...parts) {
  return parts.filter(Boolean).join(" ");
}

export default function Input({
  id,
  label,
  hint,
  error,
  tone = "light",
  trailing,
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

  const inputClasses = joinClasses(
    "w-full h-11 border px-md font-body text-body-md transition-colors duration-150 ease-link-hover rounded-none focus:outline-none",
    isDark
      ? "bg-dark-surface-container-low text-dark-on-surface placeholder:text-dark-muted"
      : "bg-light-surface text-light-on-surface placeholder:text-light-muted/60",
    borderClasses,
    trailing ? "pr-16" : "",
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
      <div className="relative">
        <input
          id={id}
          aria-invalid={error ? "true" : undefined}
          className={inputClasses}
          {...rest}
        />
        {trailing && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-md">
            {trailing}
          </div>
        )}
      </div>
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
