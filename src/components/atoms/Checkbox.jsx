import Text from "@/components/atoms/Text";

function joinClasses(...parts) {
  return parts.filter(Boolean).join(" ");
}

export default function Checkbox({
  id,
  label,
  description,
  tone = "light",
  className = "",
  wrapperClassName = "",
  ...rest
}) {
  const isDark = tone === "dark";

  return (
    <label
      htmlFor={id}
      className={joinClasses(
        "inline-flex items-start gap-sm cursor-pointer select-none",
        wrapperClassName
      )}
    >
      <input
        id={id}
        type="checkbox"
        className={joinClasses(
          "mt-1 h-4 w-4 shrink-0 rounded-none border transition-colors duration-150 ease-link-hover cursor-pointer focus-visible:outline focus-visible:outline-1",
          isDark
            ? "border-dark-outline bg-dark-surface-container-low accent-dark-primary focus-visible:outline-dark-on-surface"
            : "border-light-outline bg-light-surface accent-light-primary focus-visible:outline-light-on-surface",
          className
        )}
        {...rest}
      />
      <span className="flex flex-col gap-0.5">
        {label && (
          <Text
            as="span"
            variant="body-md"
            tone={isDark ? "dark" : "light"}
          >
            {label}
          </Text>
        )}
        {description && (
          <Text
            as="span"
            variant="body-sm"
            tone={isDark ? "dark-muted" : "light-muted"}
          >
            {description}
          </Text>
        )}
      </span>
    </label>
  );
}
