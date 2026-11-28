import Text from "@/components/atoms/Text";

export default function ExperienceRow({ experience }) {
  const timeframe = experience.period || experience.year || "";
  const skills = Array.isArray(experience.skills)
    ? experience.skills.filter(Boolean)
    : [];
  const points = Array.isArray(experience.points)
    ? experience.points.filter(Boolean)
    : [];

  return (
    <li className="py-lg md:py-xl md:px-md md:-mx-md border-b border-light-outline-variant grid grid-cols-1 md:grid-cols-[168px_1fr] md:gap-lg items-baseline hover:bg-light-surface-container-low transition-colors duration-150 ease-link-hover">
      {timeframe ? (
        <Text
          as="span"
          variant="body-sm"
          tone="light-muted"
          tabular
          className="hidden md:inline"
        >
          {timeframe}
        </Text>
      ) : (
        <span className="hidden md:inline" aria-hidden="true" />
      )}

      <div className="flex flex-col gap-xs min-w-0">
        <div className="flex items-baseline justify-between gap-md">
          <Text as="h2" variant="headline-md" tone="light">
            {experience.company}
          </Text>
          {timeframe && (
            <Text
              as="span"
              variant="body-sm"
              tone="light-muted"
              tabular
              className="md:hidden shrink-0"
            >
              {timeframe}
            </Text>
          )}
        </div>

        <Text as="span" variant="body-sm" tone="light-muted">
          {experience.role}
        </Text>

        {points.length > 0 && (
          <div className="flex flex-col gap-sm pt-xs max-w-prose">
            {points.map((point, idx) => (
              <Text key={idx} as="p" variant="body-md" tone="light">
                {point}
              </Text>
            ))}
          </div>
        )}

        {skills.length > 0 && (
          <Text as="span" variant="body-sm" tone="light-muted" className="pt-xs">
            {skills.join(" · ")}
          </Text>
        )}
      </div>
    </li>
  );
}
