"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Compass, Cpu, Factory } from "lucide-react";

const HERO_PILLARS = [
  {
    icon: Compass,
    label: "Concept to Production",
    detail: "CAD, FEA & Rig Validation",
  },
  {
    icon: Cpu,
    label: "Driveline & EV Reducers",
    detail: "Agri, Mining & Utility SPVs",
  },
  {
    icon: Factory,
    label: "Lean Leased Supply",
    detail: "Nagpur Hub • Global Delivery",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Slide 1 conversion: Hero section featuring ADIG's signature typographic lockup,
 * brand subtitle, and quick navigation into capabilities.
 */
export function HeroSection() {
  return (
    <section
      id="top"
      className="engineering-grid relative overflow-hidden border-b border-slate-200 bg-white"
    >
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#2ea8c5]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#c20000]/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-14 lg:px-8">
        {/* Presentation signature teal top rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          style={{ originX: 0 }}
          className="mb-12 h-[3px] w-full rounded-full bg-[#2ea8c5]"
        />

        <div className="mx-auto max-w-5xl">
          {/* ADIG Monogram Typographic Lockup from Slide 1 */}
          <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4">
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
              className="font-[family-name:var(--font-poppins)] text-[96px] font-black leading-[0.82] text-[#c20000] sm:text-[132px] lg:text-[152px]"
            >
              A
            </motion.span>
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT }}
              className="space-y-2 sm:space-y-3"
            >
              <div className="font-[family-name:var(--font-poppins)] text-2xl font-extrabold tracking-wide text-[#334155] sm:text-4xl">
                UTO
              </div>
              <h1 className="font-[family-name:var(--font-poppins)] text-xl font-extrabold leading-snug tracking-wide text-[#334155] sm:text-3xl lg:text-[36px]">
                GRI
                <span className="ml-2 text-[#c20000]">D</span>ESIGN{" "}
                <span className="ml-1 text-[#c20000]">I</span>NDUSTRIALIZATION{" "}
                <span className="ml-1 text-[#c20000]">G</span>ROUP
              </h1>
            </motion.div>
          </div>

          {/* Subtitle & Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: EASE_OUT }}
            className="mt-10 border-l-4 border-[#c20000] pl-5 sm:ml-4"
          >
            <p className="font-[family-name:var(--font-poppins)] text-xl font-extrabold tracking-wide text-[#5b9bd5] sm:text-3xl">
              ADIG CONSULTING SERVICES
            </p>
            <p className="mt-2 text-base font-medium uppercase tracking-[0.22em] text-slate-500 sm:text-xl">
              CONCEPT TO MASS PRODUCTION
            </p>
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: EASE_OUT }}
            className="mt-10 flex flex-wrap items-center gap-4 sm:ml-4"
          >
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#portfolio"
              className="inline-flex items-center gap-2 rounded-lg bg-[#c20000] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#a30000]"
            >
              Explore Engineering Portfolio
              <ArrowDownRight className="h-4 w-4" />
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#lifecycle"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-[#2ea8c5] hover:text-[#2ea8c5]"
            >
              View 5-Stage Lifecycle
            </motion.a>
          </motion.div>

          {/* Quick summary cards */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.1, delayChildren: 0.38 },
              },
            }}
            className="mt-14 grid gap-4 sm:grid-cols-3"
          >
            {HERO_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.45, ease: EASE_OUT },
                    },
                  }}
                  whileHover={{ y: -4 }}
                  className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white/95 p-4 shadow-xs transition-shadow hover:shadow-md"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2ea8c5]/10 text-[#2ea8c5]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-poppins)] text-sm font-bold text-slate-800">
                      {item.label}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {item.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
