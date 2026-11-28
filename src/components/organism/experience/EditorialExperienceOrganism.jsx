import EditorialPageIntro from "@/components/organism/shared/EditorialPageIntro";
import { deriveExperienceTimeline } from "@/lib/editorialFormatters";
import EditorialExperienceRow from "./molecules/EditorialExperienceRow";

export default function EditorialExperienceOrganism({ experiences = [] }) {
  const timelineSpan = deriveExperienceTimeline(experiences);
  const metaLabel = timelineSpan
    ? `${timelineSpan} · Bandung & Remote`
    : "Bandung & Remote";

  return (
    <div className="bg-light-surface text-light-on-surface">
      <EditorialPageIntro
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
                  <EditorialExperienceRow
                    key={experience.id}
                    experience={experience}
                  />
                ))}
              </ul>
            ) : (
              <p className="font-body text-body-md text-light-muted border-t border-light-outline-variant pt-lg">
                No experience entries yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
