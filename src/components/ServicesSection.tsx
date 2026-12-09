import { Cog, Gauge, Settings2 } from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/presentationData";
import { SectionHeader } from "./SectionHeader";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  if (icon === "repower") return <Gauge className="h-6 w-6 text-[#c20000]" />;
  if (icon === "driveline")
    return <Settings2 className="h-6 w-6 text-[#2ea8c5]" />;
  return <Cog className="h-6 w-6 text-[#5b9bd5]" />;
}

/**
 * Slide 2 conversion: Company background alongside the three core engineering service pillars.
 */
export function ServicesSection() {
  return (
    <section id="portfolio" className="bg-slate-50/70 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About & Capabilities"
          redText="ENGINEERING"
          slateText="SERVICES PORTFOLIO"
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Our Background */}
          <Reveal className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-sm lg:col-span-5">
            <div>
              <h3 className="font-[family-name:var(--font-poppins)] text-2xl font-bold text-slate-800">
                Our <span className="text-[#c20000]">Background</span>
              </h3>
              <div className="mt-3 h-1 w-14 rounded-full bg-[#c20000]" />
              <p className="mt-6 text-lg leading-relaxed text-slate-600 sm:text-xl">
                We are a high-caliber group of elite Automobile Engineers who
                have previously operated at senior leadership levels within
                world-reputed Vehicle Industries for state-of-the-art Design and
                Development.
              </p>
            </div>

            <div className="mt-8 rounded-xl border border-slate-200/80 bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Core Focus
              </p>
              <p className="mt-1 text-sm font-medium text-slate-700">
                State-of-the-art automotive drivetrain architecture, vehicle
                repowering, and industrialization from concept to production.
              </p>
            </div>
          </Reveal>

          {/* Right: 3 Engineering Service Cards */}
          <StaggerContainer className="flex flex-col justify-between gap-5 lg:col-span-7">
            {SERVICES.map((service) => (
              <StaggerItem key={service.id} hoverLift>
                <article className="group flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-[#2ea8c5]/60 hover:shadow-md sm:flex-row sm:items-start">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 transition-colors group-hover:bg-slate-50">
                    <ServiceIcon icon={service.icon} />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-poppins)] text-lg font-bold text-slate-800">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {service.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
