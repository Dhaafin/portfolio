import ReadingBand from "@/components/organism/shared/ReadingBand";
import HeroSection from "./hero/HeroSection";
import AboutSection from "./about/AboutSection";
import EducationSection from "./education/EducationSection";
import ExperienceSection from "./experience/ExperienceSection";
import ProjectsSection from "./projects/ProjectsSection";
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

      <ReadingBand>
        <AboutSection />
        <EducationSection />
        <ExperienceSection experiences={allExperiences || []} />
        <ProjectsSection projects={publishedProjects} />
      </ReadingBand>
    </div>
  );
};

export default LandingPageOrganism;
