import { Check } from "lucide-react";
import {
  MINING_POINTS,
  UTILITY_POINTS,
  type PowerpackPoint,
} from "@/data/presentationData";
import { SectionHeader } from "./SectionHeader";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";
import { BlurredImage } from "./BlurredImage";

function PointList({ items }: { items: PowerpackPoint[] }) {
  return (
    <StaggerContainer className="mt-6 space-y-4">
      {items.map((point) => (
        <StaggerItem key={point.title}>
          <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
            <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#c20000]/10 text-[#c20000]">
              <Check className="h-3.5 w-3.5 stroke-[3]" />
            </div>
            <div>
              <h4 className="font-[family-name:var(--font-poppins)] text-base font-bold text-slate-800">
                {point.title}:
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 sm:text-base">
                {point.description}
              </p>
            </div>
          </div>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}

/**
 * Slides 7 & 8 conversion: Powerpack Overhauling for Deep Mining Tippers (16-32t)
 * and Utility SPVs ("No Emission" Municipal Garbage Compactors).
 */
export function PowerpackSection() {
  return (
    <section id="powerpacks" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
        {/* Slide 7: Deep Mining */}
        <div>
          <SectionHeader
            eyebrow="Heavy Fleet Repowering"
            redText="POWERPACK OVERHAULING:"
            slateText="DEEP MINING"
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-7 w-1 rounded-full bg-[#c20000]" />
                <h3 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-slate-800 sm:text-2xl">
                  Indian Mining Small &amp; Medium size Tippers (16 to 32 ton)
                </h3>
              </div>

              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                ADIG completely overhauls multi-axle tippers and small-size
                dumper fleets widely used in Indian captive open cast mines,
                quarry environments, and inter mine surface transport tasks:
              </p>

              <PointList items={MINING_POINTS} />
            </div>

            <Reveal className="grid gap-4 lg:col-span-5" delay={0.1}>
              <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-sm">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <BlurredImage
                    src="/images/mining-tipper-1.jpg"
                    alt="16 to 32 ton mining tipper operating in Indian quarry"
                    fill
                    className="object-cover"
                  />
                </div>
                <figcaption className="bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Captive Open Cast Mining Fleet (16–32T)
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-sm">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <BlurredImage
                    src="/images/mining-tipper-2.jpg"
                    alt="Tipper climbing steep muddy quarry ramp under payload"
                    fill
                    className="object-cover"
                  />
                </div>
                <figcaption className="bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Steep Quarry Ramp Gradeability
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>

        {/* Slide 8: Utility SPVs */}
        <div>
          <SectionHeader
            eyebrow="Zero-Emission Municipal Retrofits"
            redText="POWERPACK OVERHAULING:"
            slateText="UTILITY SPVS"
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal className="order-2 lg:order-1 lg:col-span-5" delay={0.1}>
              <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <BlurredImage
                    src="/images/municipal-compactor.jpg"
                    alt="No Emission Municipal Garbage Compactor"
                    fill
                    className="object-cover"
                  />
                </div>
                <figcaption className="border-t border-slate-200 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Pure Electric Hydraulic Compactor Retrofit
                </figcaption>
              </figure>
            </Reveal>

            <div className="order-1 lg:order-2 lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-7 w-1 rounded-full bg-[#c20000]" />
                <h3 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-slate-800 sm:text-2xl">
                  &ldquo;No Emission&rdquo; Municipal Garbage Compactors
                </h3>
              </div>

              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                We revitalize and repower critical municipal corporation fleet
                structures, introducing completely customized utility setups
                specifically for the repowering of these vehicles.
              </p>

              <PointList items={UTILITY_POINTS} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
