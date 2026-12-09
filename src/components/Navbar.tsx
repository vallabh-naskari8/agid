"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Portfolio", href: "#portfolio" },
  { label: "Vision", href: "#vision" },
  { label: "Operations", href: "#operations" },
  { label: "Lifecycle", href: "#lifecycle" },
  { label: "Axles", href: "#axles" },
  { label: "Powerpacks", href: "#powerpacks" },
  { label: "Case Study", href: "#client-case" },
];

/**
 * Sticky navigation bar with compact ADIG geometric mark and smooth section links.
 */
export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap focus:outline-none"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#c20000]/10 font-[family-name:var(--font-poppins)] text-2xl font-black leading-none text-[#c20000] transition-transform group-hover:scale-105">
            A
          </span>
          <div className="leading-tight">
            <span className="block font-[family-name:var(--font-poppins)] text-sm font-extrabold tracking-wide text-slate-800">
              A<span className="text-[#c20000]">D</span>
              <span className="text-[#c20000]">I</span>
              <span className="text-[#c20000]">G</span>
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-widest text-[#5b9bd5]">
              Consulting Services
            </span>
          </div>
        </a>

        <nav className="hidden min-w-0 items-center justify-center gap-4 lg:flex xl:gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-wide text-slate-600 transition-colors hover:text-[#c20000] xl:text-xs xl:tracking-wider"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contact"
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#c20000] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition-all hover:bg-[#a30000] sm:inline-flex"
          >
            Partner With Us
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
          >
            <div className="px-4 py-4">
              <nav className="grid grid-cols-2 gap-2">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-700 hover:bg-slate-50 hover:text-[#c20000]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#c20000] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
              >
                Partner With Us
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
