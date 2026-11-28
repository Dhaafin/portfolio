import EditorialExperienceOrganism from "@/components/organism/experience/EditorialExperienceOrganism";
import { getAllExperiences } from "@/services/experiences";

export const metadata = {
  title: "Experience — Dhaafin",
  description:
    "Professional experience across front-end software engineering, project governance, and cloud systems.",
};

export default async function ExperiencePage() {
  const experiences = await getAllExperiences();

  return <EditorialExperienceOrganism experiences={experiences || []} />;
}
