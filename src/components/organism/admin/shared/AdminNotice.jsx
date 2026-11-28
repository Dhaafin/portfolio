import Text from "@/components/atoms/Text";

export default function AdminNotice({
  tone = "neutral",
  role,
  action,
  children,
  className = "",
}) {
  const isError = tone === "error";
  const resolvedRole = role ?? (isError ? "alert" : "status");

  return (
    <div
      role={resolvedRole}
      className={[
        "px-md py-sm flex flex-col sm:flex-row sm:items-center justify-between gap-sm",
        isError
          ? "border-l-2 border-[#8B2626] bg-light-surface-container-low"
          : "border border-light-outline-variant bg-light-surface-container-low",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Text
        as="p"
        variant="body-sm"
        tone={isError ? undefined : "light"}
        className={isError ? "text-[#8B2626]" : ""}
      >
        {children}
      </Text>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
