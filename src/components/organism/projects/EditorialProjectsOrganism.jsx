import EditorialPageIntro from "@/components/organism/shared/EditorialPageIntro";
import EditorialProjectRow from "./molecules/EditorialProjectRow";

export default function EditorialProjectsOrganism({ projects = [] }) {
  const count = projects.length;
  const metaLabel = `${count} ${count === 1 ? "selected work" : "selected works"} · Web, machine learning, and systems`;

  return (
    <div className="bg-light-surface text-light-on-surface">
      <EditorialPageIntro
        title="Projects"
        description="An index of machine learning pipelines, signal processing research, and full-stack digital architectures built for clarity and durability."
        meta={metaLabel}
      />

      <div className="bg-light-surface text-light-on-surface px-md md:px-xl">
        <div className="w-full max-w-reading-max mx-auto">
          <div className="pt-xl pb-section md:pt-section md:pb-section">
            {projects.length > 0 ? (
              <ul className="flex flex-col border-t border-light-outline-variant">
                {projects.map((project) => (
                  <EditorialProjectRow key={project.id} project={project} />
                ))}
              </ul>
            ) : (
              <p className="font-body text-body-md text-light-muted border-t border-light-outline-variant pt-lg">
                No published projects yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
