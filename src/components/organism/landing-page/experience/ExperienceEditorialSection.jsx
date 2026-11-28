import EditorialSectionLink from "../editorial/EditorialSectionLink";
import ExperienceEditorialItem from "./molecules/ExperienceEditorialItem";

const LANDING_EXPERIENCE_LIMIT = 3;

function deriveTimelineSpan(experiences) {
  if (!experiences.length) return "";

  const years = experiences
    .flatMap((exp) => {
      const source = `${exp.period || ""} ${exp.year || ""}`;
      return (source.match(/\b(19|20)\d{2}\b/g) || []).map(Number);
    })
    .filter((y) => !Number.isNaN(y));

  if (!years.length) return "";

  const minYear = Math.min(...years);
  const hasPresent = experiences.some((exp) =>
    /present/i.test(`${exp.period || ""} ${exp.year || ""}`)
  );
  const maxLabel = hasPresent ? "Present" : String(Math.max(...years));

  return minYear === Number(maxLabel) ? String(minYear) : `${minYear} – ${maxLabel}`;
}

export default function ExperienceEditorialSection({
  heading = "Experience",
  experiences = [],
  limit = LANDING_EXPERIENCE_LIMIT,
}) {
  if (!experiences.length) return null;

  const visibleExperiences = experiences.slice(0, limit);
  const spanLabel = deriveTimelineSpan(experiences);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="pt-lg md:pt-xl border-t border-light-outline-variant flex flex-col gap-md md:gap-lg"
    >
      <div className="flex items-baseline justify-between gap-md md:gap-lg">
        <h2
          id="experience-heading"
          className="font-headline text-headline-sm text-light-on-surface"
        >
          {heading}
        </h2>
        {spanLabel && (
          <span className="font-body text-body-sm text-light-muted tabular-nums">
            {spanLabel}
          </span>
        )}
      </div>

      <ul className="flex flex-col gap-lg md:gap-xl">
        {visibleExperiences.map((experience) => (
          <ExperienceEditorialItem key={experience.id} experience={experience} />
        ))}
      </ul>

      <EditorialSectionLink href="/experience" label="Read more" />
    </section>
  );
}
