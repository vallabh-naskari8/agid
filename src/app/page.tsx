import { MotionProvider } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { VisionMissionSection } from "@/components/VisionMissionSection";
import { OperationalFrameworkSection } from "@/components/OperationalFrameworkSection";
import { LifecycleSection } from "@/components/LifecycleSection";
import { AxleDesignSection } from "@/components/AxleDesignSection";
import { PowerpackSection } from "@/components/PowerpackSection";
import { ManufacturingSection } from "@/components/ManufacturingSection";
import { ClientCaseStudySection } from "@/components/ClientCaseStudySection";
import { FooterSection } from "@/components/FooterSection";

export default function HomePage() {
  return (
    <MotionProvider>
      <div className="flex min-h-screen flex-col bg-white">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <ServicesSection />
          <VisionMissionSection />
          <OperationalFrameworkSection />
          <LifecycleSection />
          <AxleDesignSection />
          <PowerpackSection />
          <ManufacturingSection />
          <ClientCaseStudySection />
        </main>
        <FooterSection />
      </div>
    </MotionProvider>
  );
}
