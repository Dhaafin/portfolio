export default function EditorialExperienceRow({ experience }) {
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
        <span className="hidden md:inline font-body text-body-sm text-light-muted tabular-nums">
          {timeframe}
        </span>
      ) : (
        <span className="hidden md:inline" aria-hidden="true" />
      )}

      <div className="flex flex-col gap-xs min-w-0">
        <div className="flex items-baseline justify-between gap-md">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            {experience.company}
          </h2>
          {timeframe && (
            <span className="md:hidden font-body text-body-sm text-light-muted tabular-nums shrink-0">
              {timeframe}
            </span>
          )}
        </div>

        <span className="font-body text-body-sm text-light-muted">
          {experience.role}
        </span>

        {points.length > 0 && (
          <div className="flex flex-col gap-sm pt-xs max-w-prose">
            {points.map((point, idx) => (
              <p
                key={idx}
                className="font-body text-body-md text-light-on-surface text-pretty"
              >
                {point}
              </p>
            ))}
          </div>
        )}

        {skills.length > 0 && (
          <span className="font-body text-body-sm text-light-muted pt-xs">
            {skills.join(" · ")}
          </span>
        )}
      </div>
    </li>
  );
}
