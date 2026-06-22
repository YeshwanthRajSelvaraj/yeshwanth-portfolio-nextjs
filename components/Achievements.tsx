"use client";

import { motion } from "framer-motion";
import { FlaskConical, Trophy, Users, BookOpen } from "lucide-react";
import { achievements } from "@/lib/data";

const icons = [Trophy, Users, BookOpen, FlaskConical];

export default function Achievements() {
  return (
    <section id="achievements" className="section-shell border-b hairline px-6 py-32 lg:pl-[17rem] lg:pr-16">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow">09 · Achievements &amp; Leadership</p>
        <h2 className="section-heading mt-4">Recognition</h2>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((a, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="premium-card rounded-2xl p-6"
              >
                <Icon size={20} className="text-signal" />
                <p className="mt-5 text-base font-semibold text-parchment">{a.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate">{a.detail}</p>
              </motion.div>
            );
          })}
        </div>
        <div className="mt-12 text-center sm:text-left">
          <p className="font-mono text-xs text-slatedim uppercase tracking-wider">
            For more achievements and national-level tech events winnings, check my{" "}
            <a href="https://www.linkedin.com/in/yeshwanth-raj-selvaraj-153796248/" target="_blank" rel="noopener noreferrer" className="text-signal hover:underline">
              LinkedIn
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
