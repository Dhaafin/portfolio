import Text from "@/components/atoms/Text";
import PageIntro from "@/components/organism/shared/PageIntro";
import { deriveExperienceTimeline } from "@/lib/editorialFormatters";
import ExperienceRow from "./molecules/ExperienceRow";

export default function ExperienceOrganism({ experiences = [] }) {
  const timelineSpan = deriveExperienceTimeline(experiences);
  const metaLabel = timelineSpan
    ? `${timelineSpan} · Bandung & Remote`
    : "Bandung & Remote";

  return (
    <div className="bg-light-surface text-light-on-surface">
      <PageIntro
        title="Experience"
        description="Roles across front-end engineering, project governance, and cloud systems — building dependable software and structured workflows."
        meta={metaLabel}
      />

      <div className="bg-light-surface text-light-on-surface px-md md:px-xl">
        <div className="w-full max-w-reading-max mx-auto">
          <div className="pt-xl pb-section md:pt-section md:pb-section">
            {experiences.length > 0 ? (
              <ul className="flex flex-col border-t border-light-outline-variant">
                {experiences.map((experience) => (
                  <ExperienceRow key={experience.id} experience={experience} />
                ))}
              </ul>
            ) : (
              <Text
                as="p"
                variant="body-md"
                tone="light-muted"
                className="border-t border-light-outline-variant pt-lg"
              >
                No experience entries yet.
              </Text>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
