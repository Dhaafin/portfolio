import Text from "@/components/atoms/Text";

function joinClasses(...parts) {
  return parts.filter(Boolean).join(" ");
}

export default function Select({
  id,
  label,
  hint,
  error,
  tone = "light",
  className = "",
  wrapperClassName = "",
  children,
  ...rest
}) {
  const isDark = tone === "dark";

  const borderClasses = error
    ? "border-[#8B2626] focus:border-[#8B2626]"
    : isDark
      ? "border-dark-outline-variant focus:border-dark-on-surface"
      : "border-light-outline-variant focus:border-light-on-surface";

  const selectClasses = joinClasses(
    "w-full h-11 border px-md font-body text-body-md transition-colors duration-150 ease-link-hover rounded-none focus:outline-none cursor-pointer",
    isDark
      ? "bg-dark-surface-container-low text-dark-on-surface"
      : "bg-light-surface text-light-on-surface",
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
      <select
        id={id}
        aria-invalid={error ? "true" : undefined}
        className={selectClasses}
        {...rest}
      >
        {children}
      </select>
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
