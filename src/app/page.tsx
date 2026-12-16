import { CredentialsSection } from "@/components/experience/credentials-section";
import { ExperienceSection } from "@/components/experience/experience-section";
import { Hero } from "@/components/hero/hero";
import { OpenSourceSection } from "@/components/projects/open-source-section";
import { ProjectsSection } from "@/components/projects/projects-section";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { StackMarqueeBand } from "@/components/site/stack-marquee-band";
import { WritingSection } from "@/components/site/writing-section";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <StackMarqueeBand />
        <ExperienceSection />
        <ProjectsSection />
        <OpenSourceSection />
        <CredentialsSection />
        <WritingSection />
      </main>
      <SiteFooter />
    </>
  );
}
