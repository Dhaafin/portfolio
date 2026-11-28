import Text from "@/components/atoms/Text";
import SectionLink from "@/components/organism/shared/SectionLink";
import { deriveExperienceTimeline } from "@/lib/editorialFormatters";
import ExperienceItem from "./molecules/ExperienceItem";

const LANDING_EXPERIENCE_LIMIT = 3;

export default function ExperienceSection({
  heading = "Experience",
  experiences = [],
  limit = LANDING_EXPERIENCE_LIMIT,
}) {
  if (!experiences.length) return null;

  const visibleExperiences = experiences.slice(0, limit);
  const spanLabel = deriveExperienceTimeline(experiences);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="pt-lg md:pt-xl border-t border-light-outline-variant flex flex-col gap-md md:gap-lg"
    >
      <div className="flex items-baseline justify-between gap-md md:gap-lg">
        <Text as="h2" id="experience-heading" variant="headline-sm" tone="light">
          {heading}
        </Text>
        {spanLabel && (
          <Text as="span" variant="body-sm" tone="light-muted" tabular>
            {spanLabel}
          </Text>
        )}
      </div>

      <ul className="flex flex-col gap-lg md:gap-xl">
        {visibleExperiences.map((experience) => (
          <ExperienceItem key={experience.id} experience={experience} />
        ))}
      </ul>

      <SectionLink href="/experience" label="Read more" />
    </section>
  );
}
