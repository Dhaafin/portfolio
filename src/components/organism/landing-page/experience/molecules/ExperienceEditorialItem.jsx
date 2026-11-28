function buildExperienceMeta(experience) {
  const skills = Array.isArray(experience.skills)
    ? experience.skills.filter(Boolean).slice(0, 3)
    : [];

  if (skills.length > 0) {
    return skills.join(" · ");
  }

  return experience.era || "";
}

function getExperienceSummary(experience) {
  if (Array.isArray(experience.points) && experience.points.length > 0) {
    return experience.points[0];
  }
  return "";
}

export default function ExperienceEditorialItem({ experience }) {
  const timeframe = experience.period || experience.year || "";
  const meta = buildExperienceMeta(experience);
  const mobileMeta = [timeframe, meta].filter(Boolean).join(" · ");
  const summary = getExperienceSummary(experience);

  return (
    <li className="grid grid-cols-1 md:grid-cols-[1fr_auto] md:gap-x-lg gap-y-xs items-baseline">
      <h3 className="font-body text-body-md text-light-on-surface">
        {experience.role} — {experience.company}
      </h3>

      {timeframe && (
        <span className="hidden md:inline font-body text-body-sm text-light-muted tabular-nums">
          {timeframe}
        </span>
      )}

      {meta && (
        <span className="hidden md:block font-body text-body-sm text-light-muted md:col-span-2">
          {meta}
        </span>
      )}

      {mobileMeta && (
        <span className="md:hidden font-body text-body-sm text-light-muted tabular-nums">
          {mobileMeta}
        </span>
      )}

      {summary && (
        <p className="font-body text-body-sm text-light-muted md:col-span-2 max-w-prose text-pretty pt-xs">
          {summary}
        </p>
      )}
    </li>
  );
}
