"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  redText: string;
  slateText: string;
  eyebrow?: string;
  id?: string;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Reusable section title matching the presentation's signature red + slate header
 * and animated 3px teal (#2ea8c5) horizontal rule.
 */
export function SectionHeader({
  redText,
  slateText,
  eyebrow,
  id,
}: SectionHeaderProps) {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: EASE_OUT }}
      className="mb-10 scroll-mt-24"
    >
      {eyebrow && (
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#2ea8c5]">
          {eyebrow}
        </p>
      )}
      <h2 className="font-[family-name:var(--font-poppins)] text-2xl font-extrabold uppercase tracking-tight sm:text-3xl lg:text-[32px]">
        <span className="text-[#c20000]">{redText}</span>{" "}
        <span className="text-[#475569]">{slateText}</span>
      </h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT }}
        style={{ originX: 0 }}
        className="mt-3 h-[3px] w-full rounded-full bg-[#2ea8c5]"
      />
    </motion.div>
  );
}
