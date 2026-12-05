import { HeroSection } from "@/components/home/HeroSection";
import { NotificationsPreview } from "@/components/home/NotificationsPreview";
import { InstitutionalHighlights } from "@/components/home/InstitutionalHighlights";
import { AboutSection } from "@/components/home/AboutSection";
import { AcademicProgramsSection } from "@/components/home/AcademicProgramsSection";
import { WhyArtaSection } from "@/components/home/WhyArtaSection";
import { CampusInfrastructureSection } from "@/components/home/CampusInfrastructureSection";
import { PlacementsPreview } from "@/components/home/PlacementsPreview";
import { ResearchPreview } from "@/components/home/ResearchPreview";
import { CampusLifePreview } from "@/components/home/CampusLifePreview";
import { ResourcesDirectory } from "@/components/home/ResourcesDirectory";
import { AdmissionsCta } from "@/components/home/AdmissionsCta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <NotificationsPreview />
      <InstitutionalHighlights />
      <AboutSection />
      <AcademicProgramsSection />
      <WhyArtaSection />
      <CampusInfrastructureSection />
      <PlacementsPreview />
      <ResearchPreview />
      <CampusLifePreview />
      <ResourcesDirectory />
      <AdmissionsCta />
    </>
  );
}
