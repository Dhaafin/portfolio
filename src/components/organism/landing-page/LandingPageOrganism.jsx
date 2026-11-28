import HeroSection from "./hero/HeroSection";
import EditorialReadingBand from "./editorial/EditorialReadingBand";
import AboutEditorialSection from "./about/AboutEditorialSection";
import EducationEditorialSection from "./education/EducationEditorialSection";
import AboutSection from "./molecules/AboutSection";
import { getLandingProjects } from "@/services/projects";
import { getLandingExperiences } from "@/services/experiences";
import { getLandingCertifications } from "@/services/certifications";

const LandingPageOrganism = async () => {
  const [projects, experiences, certifications] = await Promise.all([
    getLandingProjects(),
    getLandingExperiences(),
    getLandingCertifications(),
  ]);

  return (
    <div className="bg-background">
      <HeroSection />

      <EditorialReadingBand>
        <AboutEditorialSection />
        <EducationEditorialSection />
      </EditorialReadingBand>

      <section id="identity">
        <AboutSection
          projects={projects || []}
          experiences={experiences || []}
          certifications={certifications || []}
        />
      </section>
    </div>
  );
};

export default LandingPageOrganism;
