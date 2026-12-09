import { Check, Globe2, ArrowLeftRight } from "lucide-react";
import { CLIENT_CASE_POINTS } from "@/data/presentationData";
import { SectionHeader } from "./SectionHeader";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

/**
 * Slide 11 conversion: Major Client Case Study — EV Autonomous Tractor Client.
 */
export function ClientCaseStudySection() {
  return (
    <section id="client-case" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Client Case Study"
          redText="MAJOR CLIENT:"
          slateText="EV AUTONOMOUS TRACTOR CLIENT"
        />

        <Reveal className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-[#2ea8c5]/5 p-6 shadow-sm sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-center">
            <div className="flex items-center gap-3">
              <span className="h-8 w-1 rounded-full bg-[#c20000]" />
              <h3 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-slate-800 sm:text-2xl">
                Next-Gen Autonomous Drivetrain Engineering
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#2ea8c5]/40 bg-[#2ea8c5]/10 px-4 py-1.5 text-xs font-semibold text-slate-700">
              <Globe2 className="h-4 w-4 text-[#2ea8c5]" />
              <span>India Engineering</span>
              <ArrowLeftRight className="h-3.5 w-3.5 text-slate-400" />
              <span>USA Spares Supply</span>
            </div>
          </div>

          <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
            As a dedicated engineering partner for Tractor&apos;s
            next-generation models, ADIG plays a comprehensive role in the
            development and deployment cycle:
          </p>

          <StaggerContainer className="mt-8 grid gap-5 md:grid-cols-3">
            {CLIENT_CASE_POINTS.map((point) => (
              <StaggerItem key={point.title} hoverLift className="h-full">
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-md">
                  <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#c20000]/10 text-[#c20000]">
                    <Check className="h-4 w-4 stroke-[3]" />
                  </div>
                  <h4 className="font-[family-name:var(--font-poppins)] text-base font-bold text-slate-800">
                    {point.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {point.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Reveal>
      </div>
    </section>
  );
}
