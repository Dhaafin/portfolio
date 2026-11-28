import Text from "@/components/atoms/Text";
import PageIntro from "@/components/organism/shared/PageIntro";
import ProjectRow from "./molecules/ProjectRow";

export default function ProjectsOrganism({ projects = [] }) {
  const count = projects.length;
  const metaLabel = `${count} ${count === 1 ? "selected work" : "selected works"} · Web, machine learning, and systems`;

  return (
    <div className="bg-light-surface text-light-on-surface">
      <PageIntro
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
                  <ProjectRow key={project.id} project={project} />
                ))}
              </ul>
            ) : (
              <Text
                as="p"
                variant="body-md"
                tone="light-muted"
                className="border-t border-light-outline-variant pt-lg"
              >
                No published projects yet.
              </Text>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
