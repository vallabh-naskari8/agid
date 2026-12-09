"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Building2, MapPin, Send, CheckCircle2 } from "lucide-react";
import { Reveal } from "./MotionPrimitives";

/**
 * Slide 12 conversion: Final call-to-action ("LET'S BUILD THE FUTURE"),
 * headquarters details in Wanadongri, Nagpur, India, and an interactive inquiry form.
 */
export function FooterSection() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState("Driveline Systems Design");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  }

  return (
    <footer
      id="contact"
      className="border-t border-slate-200 bg-slate-900 text-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="h-[3px] w-full rounded-full bg-[#2ea8c5]" />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Slide 12 Brand CTA */}
          <Reveal className="lg:col-span-7">
            <h2 className="font-[family-name:var(--font-poppins)] text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
              LET&apos;S BUILD{" "}
              <span className="text-[#c20000]">THE FUTURE</span>
            </h2>

            <p className="mt-5 text-lg font-medium leading-relaxed text-slate-300 sm:text-xl">
              Concept Design • FEA • Proto • Rig Validation • Leased Low-Volume
              Supply Operations
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-slate-800 bg-slate-800/50 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2ea8c5]/15 text-[#2ea8c5]">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Organization
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-poppins)] text-base font-bold text-white">
                    ADIG Consulting Services
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Auto &amp; Agri Design Industrialisation group
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-slate-800 bg-slate-800/50 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#c20000]/20 text-[#ff5a5a]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Headquarters
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-poppins)] text-base font-bold text-white">
                    Wanadongri, Nagpur, India
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Global Integration &amp; Engineering Hub
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Project Inquiry Card */}
          <Reveal delay={0.12} className="rounded-2xl border border-slate-800 bg-slate-800/60 p-6 sm:p-8 lg:col-span-5">
            <h3 className="font-[family-name:var(--font-poppins)] text-lg font-bold text-white">
              Start an Engineering Discussion
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Share your drivetrain, repowering, or proto manufacturing brief.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-[#2ea8c5]/40 bg-[#2ea8c5]/10 p-5 text-sm text-slate-200">
                <div className="flex items-center gap-2 font-semibold text-[#2ea8c5]">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Inquiry Recorded</span>
                </div>
                <p className="mt-2 text-slate-300">
                  Thank you, <span className="font-semibold">{name}</span>. Your
                  brief regarding <span className="font-semibold">{scope}</span>{" "}
                  is ready for review by the ADIG Consulting Services team in
                  Nagpur.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                  }}
                  className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#2ea8c5] hover:underline"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-400"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#2ea8c5] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-400"
                  >
                    Work Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#2ea8c5] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-scope"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-400"
                  >
                    Capability Focus
                  </label>
                  <select
                    id="contact-scope"
                    value={scope}
                    onChange={(e) => setScope(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white focus:border-[#2ea8c5] focus:outline-none"
                  >
                    <option>Driveline Systems Design</option>
                    <option>Vehicle &amp; Powerpack Repowering</option>
                    <option>Agri / Off-Highway / EV Reducers</option>
                    <option>FEA &amp; Proto Manufacturing</option>
                    <option>Low-Volume Leased Assembly &amp; SOPs</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-msg"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-400"
                  >
                    Project Brief
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share vehicle class, torque/load requirements, or target timeline..."
                    className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#2ea8c5] focus:outline-none"
                  />
                </div>

                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#c20000] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#a30000]"
                >
                  <Send className="h-4 w-4" />
                  Submit Project Brief
                </motion.button>
              </form>
            )}
          </Reveal>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} ADIG Consulting Services (Auto &amp;
            Agri Design Industrialisation group).
          </p>
          <p>Wanadongri, Nagpur, India • Concept to Mass Production</p>
        </div>
      </div>
    </footer>
  );
}
