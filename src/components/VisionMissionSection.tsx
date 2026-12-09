import { Eye, Rocket, ShieldCheck } from "lucide-react";
import { CORE_VALUES } from "@/data/presentationData";
import { SectionHeader } from "./SectionHeader";
import { StaggerContainer, StaggerItem } from "./MotionPrimitives";

/**
 * Slide 3 conversion: Vision, Mission, and Core Values pillars.
 */
export function VisionMissionSection() {
  return (
    <section id="vision" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Guiding Principles"
          redText="VISION, MISSION &"
          slateText="VALUES"
        />

        <StaggerContainer className="grid gap-6 md:grid-cols-3">
          {/* Our Vision */}
          <StaggerItem hoverLift className="h-full">
            <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50/50 p-7 shadow-xs transition-shadow hover:shadow-md">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#2ea8c5]/15 text-[#2ea8c5]">
                <Eye className="h-7 w-7" />
              </div>
              <h3 className="font-[family-name:var(--font-poppins)] text-2xl font-extrabold uppercase tracking-tight text-slate-800">
                OUR VISION
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Delighting customers, pursuing excellence and innovation through
                teamwork. Continuous learning, achievement orientation, and
                ethical practices to shine globally as an eco-friendly Powerpack
                Provider.
              </p>
            </article>
          </StaggerItem>

          {/* Our Mission */}
          <StaggerItem hoverLift className="h-full">
            <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50/50 p-7 shadow-xs transition-shadow hover:shadow-md">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#c20000]/10 text-[#c20000]">
                <Rocket className="h-7 w-7" />
              </div>
              <h3 className="font-[family-name:var(--font-poppins)] text-2xl font-extrabold uppercase tracking-tight text-slate-800">
                OUR MISSION
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Futuristic Powerpack solutions service provider. Meeting
                aspirations in domestic and export markets via on-time support
                from concept to mass production with optimized resource
                allocation.
              </p>
            </article>
          </StaggerItem>

          {/* Core Values */}
          <StaggerItem hoverLift className="h-full">
            <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50/50 p-7 shadow-xs transition-shadow hover:shadow-md">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#5b9bd5]/15 text-[#5b9bd5]">
                <ShieldCheck className="h-7 w-7" />
              </div>
              <h3 className="font-[family-name:var(--font-poppins)] text-2xl font-extrabold uppercase tracking-tight text-slate-800">
                CORE VALUES
              </h3>
              <ul className="mt-4 space-y-3.5">
                {CORE_VALUES.map((value) => (
                  <li
                    key={value}
                    className="flex items-start gap-3 text-base text-slate-600"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 text-sm font-bold text-[#c20000]"
                    >
                      ◆
                    </span>
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
            </article>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
