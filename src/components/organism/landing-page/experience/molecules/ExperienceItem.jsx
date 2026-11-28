import Text from "@/components/atoms/Text";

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

export default function ExperienceItem({ experience }) {
  const timeframe = experience.period || experience.year || "";
  const meta = buildExperienceMeta(experience);
  const mobileMeta = [timeframe, meta].filter(Boolean).join(" · ");
  const summary = getExperienceSummary(experience);

  return (
    <li className="grid grid-cols-1 md:grid-cols-[1fr_auto] md:gap-x-lg gap-y-xs items-baseline">
      <Text as="h3" variant="body-md" tone="light">
        {experience.role} — {experience.company}
      </Text>

      {timeframe && (
        <Text
          as="span"
          variant="body-sm"
          tone="light-muted"
          tabular
          className="hidden md:inline"
        >
          {timeframe}
        </Text>
      )}

      {meta && (
        <Text
          as="span"
          variant="body-sm"
          tone="light-muted"
          className="hidden md:block md:col-span-2"
        >
          {meta}
        </Text>
      )}

      {mobileMeta && (
        <Text
          as="span"
          variant="body-sm"
          tone="light-muted"
          tabular
          className="md:hidden"
        >
          {mobileMeta}
        </Text>
      )}

      {summary && (
        <Text
          as="p"
          variant="body-sm"
          tone="light-muted"
          className="md:col-span-2 max-w-prose text-pretty pt-xs"
        >
          {summary}
        </Text>
      )}
    </li>
  );
}
