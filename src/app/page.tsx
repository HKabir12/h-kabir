import BentoGrid from "@/components/sections/BentoGrid";
import { ContactSection } from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import { TechStackSection } from "@/components/sections/TechStack";

export default function Home() {
  return (
    <main className="min-h-screen bg-background pt-8 pb-20 md:pb-0 text-foreground selection:bg-indigo-500/30">
      <Hero />
      <Projects />
      <TechStackSection />
      <BentoGrid />
      <ContactSection />
    </main>
  );
}