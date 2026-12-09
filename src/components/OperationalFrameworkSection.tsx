import Image from "next/image";
import { Check } from "lucide-react";
import { FRAMEWORK_PILLARS } from "@/data/presentationData";
import { SectionHeader } from "./SectionHeader";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

/**
 * Slide 4 conversion: Highly Competitive Operational Framework with the three
 * presentation visuals (Precision Assembly Line, Lean Engineering Team, Global Hub).
 */
export function OperationalFrameworkSection() {
  return (
    <section id="operations" className="bg-slate-50/70 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Operational Model"
          redText="AGILITY WITH"
          slateText="GLOBAL REACH"
        />

        <Reveal className="mb-8 flex items-center gap-3">
          <span className="h-7 w-1 rounded-full bg-[#c20000]" />
          <h3 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-slate-800 sm:text-2xl">
            Highly Competitive Operational Framework
          </h3>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left: 3 Operational Framework Points */}
          <StaggerContainer className="space-y-6 lg:col-span-6">
            {FRAMEWORK_PILLARS.map((pillar) => (
              <StaggerItem key={pillar.title} hoverLift>
                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-md">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#c20000]/10 text-[#c20000]">
                    <Check className="h-4 w-4 stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="font-[family-name:var(--font-poppins)] text-lg font-bold text-slate-800">
                      {pillar.title}
                    </h4>
                    <p className="mt-1.5 text-base leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Right: 3-Image Visual Stack */}
          <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {FRAMEWORK_PILLARS.map((pillar, idx) => (
              <StaggerItem
                key={pillar.caption}
                hoverLift
                className={idx === 2 ? "sm:col-span-2" : undefined}
              >
                <figure className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                    <Image
                      src={pillar.image}
                      alt={pillar.caption}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-600">
                    <span>{pillar.caption}</span>
                    <span className="h-2 w-2 rounded-full bg-[#2ea8c5]" />
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
