"use client";

import { motion } from "framer-motion";
import { Award, Briefcase, FlaskConical, FolderKanban } from "lucide-react";
import { engineeringImpact, expertiseAreas } from "@/lib/data";

const impactStats = [
  { icon: FolderKanban, label: "Interactive Demos", value: engineeringImpact.projectsBuilt },
  { icon: FlaskConical, label: "Research Papers", value: engineeringImpact.researchPapers },
  { icon: Briefcase, label: "Internships", value: engineeringImpact.internships },
  { icon: Award, label: "Certifications", value: engineeringImpact.certifications },
];

export default function EngineeringImpactDashboard() {
  return (
    <section id="impact" className="section-shell border-b hairline px-6 py-32 lg:pl-[17rem] lg:pr-16">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow">10 · Engineering Impact</p>
        <div className="mt-4 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <h2 className="section-heading">Research &amp; engineering output</h2>
          <p className="section-subheading max-w-md">
            A record of research contributions, engineering systems, and professional
            development across industry and academia.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {impactStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="premium-card rounded-xl p-5"
            >
              <stat.icon size={18} className="text-signal" />
              <p className="mt-4 font-display text-3xl font-semibold text-parchment">
                {stat.value}
              </p>
              <p className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-slate">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {expertiseAreas.map((area, i) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="premium-card rounded-2xl p-6"
            >
              <h3 className="font-display text-base font-semibold text-parchment">
                {area.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate">{area.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {area.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full border border-hairline px-2.5 py-1 font-mono text-[0.62rem] text-slate"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
