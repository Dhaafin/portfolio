"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

// --- Sub-Components ---

const SectionHeader = memo(({ kicker, title, color = "hsl(217,91%,60%)" }) => {
  return (
    <div className="flex flex-col gap-2 mb-8 md:mb-12">
      <span
        className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em]"
        style={{ color }}
      >
        {kicker}
      </span>
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white">
        {title}
      </h2>
    </div>
  );
});

SectionHeader.displayName = "SectionHeader";

const PrimaryCTA = memo(({ href, color, text }) => {
  return (
    <div className="mt-16 flex justify-center">
      <Link
        href={href}
        className="group relative px-10 py-5 flex items-center justify-center rounded-sm overflow-hidden"
      >
        {/* Subtle Colored Background for Button Presence */}
        <div
          className="absolute inset-0 rounded-lg opacity-[0.06] group-hover:opacity-[0.12] transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{ background: `linear-gradient(to top, ${color}, transparent)` }}
        />

        {/* Center-Growing Underline */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[1px] w-0 group-hover:w-full transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{ backgroundColor: color }}
        />

        {/* Text */}
        <span
          className="relative z-10 text-[10px] font-black uppercase tracking-[0.4em] transition-colors duration-200"
          style={{ color: color }}
        >
          {text}
        </span>
      </Link>
    </div>
  );
});
PrimaryCTA.displayName = "PrimaryCTA";

// --- Main Component (Remaining Legacy Sections: Projects, Experience, Certifications) ---

export default function AboutSection({
  projects = [],
  experiences = [],
  certifications = [],
}) {
  return (
    <section
      className="relative bg-background overflow-hidden pt-24 md:pt-32 pb-24 md:pb-48 scroll-mt-32"
    >
      {/* Background ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5 blur-[120px]"
          style={{
            background: "radial-gradient(circle, #F472B6, transparent 70%)",
          }}
        />
        <div
          className="absolute top-1/3 right-1/4 translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full opacity-5 blur-[100px]"
          style={{
            background: "radial-gradient(circle, #60A5FA, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-12 md:px-24 lg:px-48">

        {/* ── 3. PROJECTS: The Showcase ("The Ledger") ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative mb-32"
        >
          <SectionHeader kicker="PROJECTS" title="Featured Works" color="#A78BFA" />

          <div className="flex flex-col border-t border-white/10 mt-12">
            {[...projects]
              .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
              .slice(0, 3)
              .map((project, i) => (
              <Link href="/projects" key={project.id}>
                <motion.div
                  className="group relative flex flex-col md:flex-row items-baseline justify-between gap-4 py-8 border-b border-white/10 overflow-hidden"
                  initial="initial"
                  whileHover="hover"
                >
                  {/* Left Hover Glow */}
                  <motion.div
                    className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-[#A78BFA]/10 to-transparent opacity-0 origin-left"
                    variants={{
                      initial: { opacity: 0, scaleX: 0 },
                      hover: { opacity: 1, scaleX: 1 },
                    }}
                    transition={{ duration: 0.4, ease: "circOut" }}
                  />

                  <div className="flex items-baseline gap-6 md:gap-12 w-full md:w-auto relative z-10">
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 group-hover:text-[#A78BFA] transition-colors duration-300 w-6">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white/70 group-hover:text-white transition-colors duration-300">
                      {project.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-6 relative z-10 self-end md:self-auto w-full md:w-auto justify-end">
                    <div className="px-3 py-1 rounded-full border border-white/10 bg-white/5">
                      <p className="text-[10px] font-bold tracking-[0.2em] text-white/40 group-hover:text-[#A78BFA] transition-colors duration-300">
                        [{project.role}]
                      </p>
                    </div>
                    <motion.span
                      className="text-[#A78BFA] text-lg font-light opacity-0 -translate-x-4"
                      variants={{
                        initial: { opacity: 0, x: -10 },
                        hover: { opacity: 1, x: 0 },
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      ↗
                    </motion.span>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>

          <PrimaryCTA href="/projects" color="#A78BFA" text="explore archive" />
        </motion.div>

        {/* ── 4. EXPERIENCES: The Path ("The Ticker") ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-32"
        >
          <SectionHeader kicker="EXPERIENCE" title="Professional Experience" color="#F472B6" />

          <div className="flex flex-col mt-12 gap-2 overflow-hidden">
            {[...experiences]
              .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
              .slice(0, 3)
              .map((exp, i) => (
              <div
                key={exp.id}
                className="group flex items-stretch gap-6 opacity-80 hover:opacity-100 transition-opacity duration-300"
                style={
                  i === 2
                    ? {
                        maskImage:
                          "linear-gradient(to bottom, black 20%, transparent 100%)",
                        WebkitMaskImage:
                          "linear-gradient(to bottom, black 20%, transparent 100%)",
                      }
                    : {}
                }
              >
                {/* Left Color Tab */}
                <motion.div
                  className="w-1 md:w-2 shrink-0 transition-all duration-300"
                  style={{ backgroundColor: exp.color || "#F472B6" }}
                  whileHover={{ width: "12px" }}
                />

                <div className="flex flex-col py-6 w-full relative">
                  <div className="flex justify-between items-end border-b border-white/10 pb-4 w-full">
                    <h3 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl md:text-5xl lg:text-6xl italic text-white/90">
                      {exp.role}
                    </h3>
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 whitespace-nowrap ml-4">
                      {exp.era || exp.period}
                    </span>
                  </div>

                  {/* Huge low opacity company name */}
                  <div className="absolute inset-0 flex items-center overflow-hidden pointer-events-none -z-10">
                    <span className="text-4xl sm:text-6xl md:text-8xl lg:text-[10rem] font-black uppercase tracking-tighter text-white/[0.02] whitespace-nowrap pt-8">
                      {exp.company}
                    </span>
                  </div>
                  <div className="pt-4">
                    <span className="text-sm md:text-base font-bold uppercase tracking-widest text-muted/60">
                      {exp.company}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <PrimaryCTA
            href="/experience"
            color="#F472B6"
            text="view trajectory"
          />
        </motion.div>

        {/* ── 5. CERTIFICATIONS: The Verified ("The Receipt") ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <SectionHeader kicker="CERTIFICATIONS" title="Licenses & Certifications" color="#FACC15" />

          <div className="mt-12 bg-black/40 border border-white/5 p-8 md:p-12 rounded-2xl font-mono text-sm md:text-base tracking-wider shadow-inner">
            <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4 text-white/40 uppercase text-xs font-bold tracking-[0.2em]">
              <span>
                {String(Math.min(3, certifications.length)).padStart(2, "0")} /{" "}
                {String(certifications.length).padStart(2, "0")} verified
              </span>
              <span>credentials</span>
            </div>

            <div className="flex flex-col gap-4">
              {[...certifications]
                .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
                .slice(0, 3)
                .map((cert) => (
                <Link href="/certifications" key={cert.id}>
                  <motion.div className="flex flex-col sm:flex-row items-baseline gap-2 sm:gap-4 text-white/50 hover:text-[#FACC15] transition-colors duration-300 group cursor-pointer">
                    <span className="uppercase font-bold shrink-0 w-24 md:w-32 truncate text-white/80 group-hover:text-white">
                      [{cert.issuer_short || "CERT"}]
                    </span>

                    <span className="hidden sm:block flex-grow border-b border-dashed border-white/20 group-hover:border-[#FACC15]/50 relative top-[-6px]" />

                    <span className="truncate max-w-[200px] md:max-w-none">
                      {cert.title}
                    </span>

                    <span className="hidden sm:block flex-grow border-b border-dashed border-white/20 group-hover:border-[#FACC15]/50 relative top-[-6px]" />

                    <span className="shrink-0 text-white/30 group-hover:text-[#FACC15]/80 text-xs">
                      [{cert.issue_date || "XXXX"}]
                    </span>
                  </motion.div>
                </Link>
              ))}
            </div>

            {certifications.length > 3 && (
              <div className="mt-8 text-center text-white/20 text-xs italic">
                ... and {certifications.length - 3} more entries ...
              </div>
            )}
          </div>

          <PrimaryCTA
            href="/certifications"
            color="#FACC15"
            text="examine credentials"
          />
        </motion.div>
      </div>
    </section>
  );
}
