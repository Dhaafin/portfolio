import Text from "@/components/atoms/Text";

function joinClasses(...parts) {
  return parts.filter(Boolean).join(" ");
}

export default function Input({
  id,
  label,
  tone = "light",
  trailing,
  className = "",
  wrapperClassName = "",
  ...rest
}) {
  const isDark = tone === "dark";

  const inputClasses = joinClasses(
    "w-full h-11 border px-md font-body text-body-md transition-colors duration-150 ease-link-hover rounded-none focus:outline-none",
    isDark
      ? "bg-dark-surface-container-low border-dark-outline-variant text-dark-on-surface placeholder:text-dark-muted focus:border-dark-on-surface"
      : "bg-light-surface border-light-outline-variant text-light-on-surface placeholder:text-light-muted focus:border-light-on-surface",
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
        <input id={id} className={inputClasses} {...rest} />
        {trailing && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-md">
            {trailing}
          </div>
        )}
      </div>
    </div>
  );
}
