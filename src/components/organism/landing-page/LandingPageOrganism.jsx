import HeroSection from "./hero/HeroSection";
import EditorialReadingBand from "./editorial/EditorialReadingBand";
import AboutEditorialSection from "./about/AboutEditorialSection";
import EducationEditorialSection from "./education/EducationEditorialSection";
import ExperienceEditorialSection from "./experience/ExperienceEditorialSection";
import ProjectsEditorialSection from "./projects/ProjectsEditorialSection";
import { getAllProjects } from "@/services/projects";
import { getAllExperiences } from "@/services/experiences";

const LandingPageOrganism = async () => {
  const [allProjects, allExperiences] = await Promise.all([
    getAllProjects(),
    getAllExperiences(),
  ]);

  const publishedProjects = (allProjects || []).filter(
    (project) => project.is_published !== false
  );

  return (
    <div className="bg-light-surface">
      <HeroSection />

      <EditorialReadingBand>
        <AboutEditorialSection />
        <EducationEditorialSection />
        <ExperienceEditorialSection experiences={allExperiences || []} />
        <ProjectsEditorialSection projects={publishedProjects} />
      </EditorialReadingBand>
    </div>
  );
};

export default LandingPageOrganism;
