"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Box,
  Cpu,
  Cog,
  Activity,
  Factory,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { LIFECYCLE_STAGES } from "@/data/presentationData";
import { SectionHeader } from "./SectionHeader";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";
import { BlurredImage } from "./BlurredImage";

const STAGE_ICONS = [Box, Cpu, Cog, Activity, Factory];
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Slide 5 conversion: 5-stage sequential Product Commercialization Lifecycle
 * with interactive stage selector and animated stage transitions.
 */
export function LifecycleSection() {
  const [activeStep, setActiveStep] = useState(0);
  const current = LIFECYCLE_STAGES[activeStep];

  return (
    <section id="lifecycle" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="End-to-End Engineering Flow"
          redText="PRODUCT COMMERCIALIZATION"
          slateText="LIFECYCLE"
        />

        <Reveal className="mb-10 flex items-center gap-3">
          <span className="h-7 w-1 rounded-full bg-[#c20000]" />
          <p className="text-base font-medium text-slate-700 sm:text-lg">
            Sequential process flow coordinating your product&apos;s design,
            verification, and sourcing lifecycle.
          </p>
        </Reveal>

        {/* 5-Stage Horizontal Pipeline Cards */}
        <StaggerContainer className="relative grid gap-4 md:grid-cols-5">
          {/* Connecting line on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-10 right-10 top-10 hidden h-1 bg-slate-200 md:block"
          />

          {LIFECYCLE_STAGES.map((stage, idx) => {
            const Icon = STAGE_ICONS[idx];
            const isActive = idx === activeStep;
            return (
              <StaggerItem key={stage.step} hoverLift>
                <button
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`group relative flex h-full w-full flex-col rounded-2xl border p-5 text-left transition-colors ${
                    isActive
                      ? "border-[#c20000] bg-white shadow-lg"
                      : "border-slate-200 bg-slate-50/70 hover:border-[#2ea8c5] hover:bg-white hover:shadow-md"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="lifecycleActiveRing"
                      transition={{ duration: 0.3, ease: EASE_OUT }}
                      className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-[#c20000]/20"
                    />
                  )}

                  <div className="relative z-10 mb-4 flex items-center justify-between">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-full border-2 transition-colors ${
                        isActive
                          ? "border-[#c20000] bg-[#c20000] text-white"
                          : "border-slate-300 bg-white text-slate-600 group-hover:border-[#2ea8c5] group-hover:text-[#2ea8c5]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      0{stage.step}
                    </span>
                  </div>

                  <h3 className="font-[family-name:var(--font-poppins)] text-sm font-bold text-slate-800">
                    {stage.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-500">
                    {stage.description}
                  </p>

                  <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-lg border border-slate-200 bg-white">
                    <BlurredImage
                      src={stage.primaryImage}
                      alt={stage.imageAlt}
                      fill
                      className="object-cover"
                    />
                  </div>
                </button>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Active Stage Deep-Dive Panel */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.step}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
              className="grid gap-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#c20000]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#c20000]">
                  Stage {current.step} of 5
                </div>
                <h4 className="mt-3 font-[family-name:var(--font-poppins)] text-2xl font-bold text-slate-800">
                  {current.title}
                </h4>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {current.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {current.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm font-medium text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2ea8c5]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {LIFECYCLE_STAGES.map((s, idx) => (
                    <button
                      key={s.step}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                        idx === activeStep
                          ? "bg-slate-800 text-white"
                          : "bg-white text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {s.shortTitle}
                    </button>
                  ))}
                  {activeStep < LIFECYCLE_STAGES.length - 1 && (
                    <button
                      type="button"
                      onClick={() => setActiveStep((prev) => prev + 1)}
                      className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-[#c20000] hover:underline"
                    >
                      Next stage
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div
                className={`grid gap-4 lg:col-span-7 ${
                  current.secondaryImage ? "sm:grid-cols-2" : "grid-cols-1"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
                  <BlurredImage
                    src={current.primaryImage}
                    alt={current.imageAlt}
                    fill
                    className="object-contain p-2"
                  />
                </div>
                {current.secondaryImage && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
                    <BlurredImage
                      src={current.secondaryImage}
                      alt={`${current.shortTitle} technical architecture`}
                      fill
                      className="object-contain p-2"
                    />
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
