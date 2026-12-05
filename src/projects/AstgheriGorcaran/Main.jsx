import SiteNavbar from "../../components/SiteNavbar";
import AboutSection from "./AboutSection";
import ApplicationForm from "./ApplicationForm";
import DirectionsSection from "./DirectionsSection";
import Hero from "./Hero";
import ProgramsSection from "./ProgramsSection";
import StagesSection from "./StagesSection";
import { scrollToApplicationForm } from "./formUtils";

const AstgheriGorcaran = () => {
  return (
    <div className="min-h-screen bg-[#120816] text-[#f6efe2]">
      <a
        href="#application-form"
        onClick={(event) => {
          event.preventDefault();
          scrollToApplicationForm();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-24 focus:z-[12000] focus:rounded-md focus:bg-[#f3d27a] focus:px-4 focus:py-2 focus:text-[#2a1608]"
      >
        Перейти к анкете
      </a>
      <SiteNavbar
        sectionLabel="Астхери Горцаран"
        sectionPath="/astgheri-gorcaran"
        className="!border-[#e8c56b]/40 !bg-[#14081c]/85 !text-[#f6efe2]"
      />
      <main>
        <Hero />
        <AboutSection />
        <DirectionsSection />
        <ProgramsSection />
        <StagesSection />
        <ApplicationForm />
      </main>
    </div>
  );
};

export default AstgheriGorcaran;
