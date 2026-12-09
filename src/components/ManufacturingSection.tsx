import { Check, ClipboardList, FileSpreadsheet, Wrench } from "lucide-react";
import { ASSEMBLY_STEPS, PROTO_SOLUTIONS } from "@/data/presentationData";
import { SectionHeader } from "./SectionHeader";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

const ASSEMBLY_ICONS = [ClipboardList, FileSpreadsheet, Wrench];

/**
 * Slides 9 & 10 conversion: Proto Manufacturing Solutions & Low-Volume Assembly & SOPs.
 */
export function ManufacturingSection() {
  return (
    <section id="manufacturing" className="bg-slate-50/70 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
        {/* Slide 9: Proto Manufacturing Solutions */}
        <div>
          <SectionHeader
            eyebrow="Rapid Physical Realization"
            redText="PROTO"
            slateText="MANUFACTURING SOLUTIONS"
          />

          <Reveal className="mb-8 flex items-center gap-3">
            <span className="h-7 w-1 rounded-full bg-[#c20000]" />
            <h3 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-slate-800 sm:text-2xl">
              Bridging Design Concepts with Physical Testing
            </h3>
          </Reveal>

          <StaggerContainer className="grid gap-6 md:grid-cols-3">
            {PROTO_SOLUTIONS.map((item) => (
              <StaggerItem key={item.title} hoverLift className="h-full">
                <article className="h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition-all hover:border-[#2ea8c5]/60 hover:shadow-md">
                  <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#c20000]/10 text-[#c20000]">
                    <Check className="h-5 w-5 stroke-[2.5]" />
                  </div>
                  <h4 className="font-[family-name:var(--font-poppins)] text-lg font-bold text-slate-800">
                    {item.title}
                  </h4>
                  <p className="mt-2.5 text-base leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        {/* Slide 10: Low-Volume Assembly & SOPs */}
        <div>
          <SectionHeader
            eyebrow="Leased Production Execution"
            redText="LOW-VOLUME"
            slateText="ASSEMBLY & SOPS"
          />

          <Reveal className="mb-8 flex items-center gap-3">
            <span className="h-7 w-1 rounded-full bg-[#c20000]" />
            <p className="text-base font-medium text-slate-700 sm:text-lg">
              Translating complex CAD designs into operational manufacturing
              setups utilizing specialized leased labor networks.
            </p>
          </Reveal>

          <StaggerContainer className="grid gap-6 md:grid-cols-3">
            {ASSEMBLY_STEPS.map((item, idx) => {
              const Icon = ASSEMBLY_ICONS[idx];
              return (
                <StaggerItem key={item.step} hoverLift className="h-full">
                  <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-md">
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2ea8c5]/12 text-[#2ea8c5]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="font-[family-name:var(--font-poppins)] text-3xl font-extrabold text-slate-200">
                        0{idx + 1}
                      </span>
                    </div>
                    <h4 className="font-[family-name:var(--font-poppins)] text-lg font-bold text-slate-800">
                      {item.step}
                    </h4>
                    <p className="mt-3 text-base leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
