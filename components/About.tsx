"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Search } from "lucide-react";
import { profile, education, researchInterests } from "@/lib/data";

export default function About() {
  const [filter, setFilter] = useState("");
  const filtered = researchInterests.filter((i) =>
    i.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <section id="about" className="section-shell border-b hairline px-6 py-32 lg:pl-[17rem] lg:pr-16">
      <div className="mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="eyebrow"
        >
          01 · about
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="section-heading mt-4"
        >
          What I&apos;m working toward
        </motion.h2>

        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-[1.4fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-6 section-subheading"
          >
            <p>{profile.bio}</p>
            <p>{profile.goals}</p>

            <div className="mt-8 flex items-start gap-4 rounded-xl border hairline bg-panel/50 p-6">
              <GraduationCap size={22} className="mt-0.5 shrink-0 text-signal" />
              <div>
                <p className="text-base font-medium text-parchment">{education.degree}</p>
                <p className="mt-1 font-mono text-sm text-slatedim">
                  {education.school} · {education.period}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            <p className="eyebrow mb-4">Research interests explorer</p>
            <div className="relative mb-4">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slatedim"
              />
              <input
                type="text"
                placeholder="Filter interests…"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full border hairline bg-panel/40 py-3 pl-10 pr-4 text-sm text-parchment outline-none focus:border-signal"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {filtered.map((interest) => (
                <motion.span
                  key={interest}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="cursor-default rounded-full border hairline px-3.5 py-2 font-mono text-xs text-slate transition-colors hover:border-signal hover:text-signal"
                >
                  {interest}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
