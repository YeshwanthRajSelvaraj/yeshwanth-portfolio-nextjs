"use client";

import { motion } from "framer-motion";
import { experience, careerTimeline } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="section-shell border-b hairline px-6 py-32 lg:pl-[17rem] lg:pr-16">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow">03 · experience</p>
        <h2 className="section-heading mt-4">Technical journey</h2>
        <p className="section-subheading mt-4 max-w-lg">
          From internships to production-scale cloud security research — building depth across
          AI, security, and systems engineering.
        </p>

        {/* Career roadmap timeline */}
        <div className="mt-14 overflow-x-auto pb-4">
          <p className="eyebrow mb-6">Career roadmap</p>
          <div className="flex min-w-[40rem] gap-0">
            {careerTimeline.map((item, i) => (
              <motion.div
                key={`${item.year}-${item.title}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="relative flex-1 px-3 first:pl-0 last:pr-0"
              >
                <div className="mb-3 flex items-center gap-2">
                  <span
                    className={`h-3 w-3 rounded-full ${
                      item.type === "research"
                        ? "bg-signal"
                        : item.type === "internship"
                          ? "bg-ok"
                          : "bg-slate"
                    }`}
                  />
                  {i < careerTimeline.length - 1 && (
                    <div className="h-px flex-1 bg-hairline" />
                  )}
                </div>
                <p className="font-mono text-[0.65rem] uppercase tracking-wider text-signal">
                  {item.year}
                </p>
                <p className="mt-1 text-sm font-medium leading-snug text-parchment">
                  {item.title}
                </p>
                <p className="mt-0.5 font-mono text-[0.62rem] text-slate">{item.org}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative mt-16 max-w-3xl">
          <div className="absolute left-[5px] top-1 h-[calc(100%-1rem)] w-px bg-hairline" />
          <ul className="space-y-14">
            {experience.map((job, i) => (
              <motion.li
                key={job.role + job.org}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative pl-9"
              >
                <span className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-signal bg-void" />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-semibold text-parchment">{job.role}</h3>
                  <span className="font-mono text-[0.68rem] uppercase tracking-wider text-slatedim">
                    {job.period}
                  </span>
                </div>
                <p className="mt-1 font-mono text-sm text-signal">{job.org}</p>
                {"mode" in job && job.mode && (
                  <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-wider text-slatedim">
                    {job.mode}
                  </p>
                )}
                <ul className="mt-4 space-y-2">
                  {job.points.map((pt) => (
                    <li key={pt} className="flex gap-2 text-base leading-relaxed text-slate">
                      <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-slatedim" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
