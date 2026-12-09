import { Tractor, Truck, Zap } from "lucide-react";
import { AXLE_CATEGORIES, type AxleCategory } from "@/data/presentationData";
import { SectionHeader } from "./SectionHeader";
import { StaggerContainer, StaggerItem } from "./MotionPrimitives";
import { BlurredImage } from "./BlurredImage";

const ACCENT_STYLES: Record<
  AxleCategory["accent"],
  { border: string; bullet: string; iconBg: string }
> = {
  red: {
    border: "border-t-4 border-t-[#c00000]",
    bullet: "bg-[#c00000]",
    iconBg: "bg-[#c00000]/10 text-[#c00000]",
  },
  blue: {
    border: "border-t-4 border-t-[#0070c0]",
    bullet: "bg-[#0070c0]",
    iconBg: "bg-[#0070c0]/10 text-[#0070c0]",
  },
  teal: {
    border: "border-t-4 border-t-[#2ea8c5]",
    bullet: "bg-slate-600",
    iconBg: "bg-[#2ea8c5]/15 text-[#2ea8c5]",
  },
};

function CategoryIcon({ accent }: { accent: AxleCategory["accent"] }) {
  if (accent === "red") return <Tractor className="h-6 w-6" />;
  if (accent === "blue") return <Truck className="h-6 w-6" />;
  return <Zap className="h-6 w-6" />;
}

/**
 * Slide 6 conversion: Agri Steered, Off-Highway, and Smart Reducers for EVs.
 */
export function AxleDesignSection() {
  return (
    <section id="axles" className="bg-slate-50/70 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Specialized Drivetrain Engineering"
          redText="AGRI AXLES &"
          slateText="OFF-HIGHWAY AXLE DESIGN"
        />

        <StaggerContainer className="grid gap-6 lg:grid-cols-3">
          {AXLE_CATEGORIES.map((category) => {
            const styles = ACCENT_STYLES[category.accent];
            return (
              <StaggerItem key={category.title} hoverLift className="h-full">
                <article
                  className={`flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-md ${styles.border}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-xl ${styles.iconBg}`}
                        >
                          <CategoryIcon accent={category.accent} />
                        </div>
                        <h3 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-slate-800">
                          {category.title}
                        </h3>
                      </div>
                      {category.tag && (
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                          {category.tag}
                        </span>
                      )}
                    </div>

                    <ul className="mt-6 space-y-4">
                      {category.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-base leading-relaxed text-slate-600"
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-2.5 h-2 w-2 shrink-0 rounded-[2px] ${styles.bullet}`}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {category.image && (
                    <figure className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-white">
                        <BlurredImage
                          src={category.image}
                          alt={category.imageCaption || category.title}
                          fill
                          className="object-contain p-2"
                        />
                      </div>
                      {category.imageCaption && (
                        <figcaption className="border-t border-slate-200 px-3 py-2 text-center text-xs font-medium text-slate-500">
                          {category.imageCaption}
                        </figcaption>
                      )}
                    </figure>
                  )}
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
