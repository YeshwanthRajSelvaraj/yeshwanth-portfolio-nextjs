"use client";

import { expertiseAreas, skills } from "@/lib/data";
import TechnicalCapabilitiesMap from "@/components/TechnicalCapabilitiesMap";
import { motion } from "framer-motion";

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-shell border-b hairline px-6 py-32 lg:pl-[17rem] lg:pr-16"
    >
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow">07 · Technical Capabilities</p>
        <div className="mt-4 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <h2 className="section-heading">Engineering &amp; research depth</h2>
          <p className="section-subheading max-w-md">
            Research engineering across artificial intelligence, quantum computing, cloud
            systems, and algorithmic foundations.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {expertiseAreas.map((area, i) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="premium-card rounded-2xl p-6"
            >
              <h3 className="font-display text-lg font-semibold text-parchment">
                {area.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate">{area.description}</p>
              <ul className="mt-5 space-y-2">
                {area.topics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-center gap-2 font-mono text-[0.72rem] text-slate"
                  >
                    <span className="h-1 w-1 rounded-full bg-signal" />
                    {topic}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <TechnicalCapabilitiesMap />

        <div className="mt-14">
          <p className="eyebrow mb-6">Categorized skills</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(Object.entries(skills) as [string, string[]][]).map(([category, items], i) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="premium-card rounded-xl p-5"
              >
                <h4 className="font-mono text-[0.72rem] uppercase tracking-wider text-signal">
                  {category}
                </h4>
                <div className="mt-4 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-hairline px-2.5 py-1 font-mono text-[0.68rem] text-slate"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
