"use client";

import { motion } from "framer-motion";
import { FlaskConical, Trophy, Users, BookOpen, Linkedin, ExternalLink, ArrowUpRight } from "lucide-react";
import { achievements, profile } from "@/lib/data";
import LeetCodeIcon from "@/components/ui/LeetCodeIcon";

const icons = [Trophy, Users, BookOpen, Trophy, FlaskConical];

export default function Achievements() {
  return (
    <section id="achievements" className="section-shell border-b hairline px-6 py-32 lg:pl-[17rem] lg:pr-16">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow">09 · Achievements &amp; Leadership</p>
        <h2 className="section-heading mt-4">Recognition</h2>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a, i) => {
            const Icon = icons[i % icons.length];
            const hasLink = "link" in a && a.link;
            return (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="premium-card flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon size={20} className="text-signal" />
                    {hasLink && (
                      <a
                        href={a.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[0.65rem] text-ok hover:underline"
                      >
                        <span>LeetCode Profile</span>
                        <ArrowUpRight size={12} />
                      </a>
                    )}
                  </div>
                  <p className="mt-5 text-base font-semibold text-parchment">{a.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{a.detail}</p>
                </div>

                {hasLink && (
                  <div className="mt-4 pt-3 border-t border-hairline/60">
                    <a
                      href={a.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 font-mono text-xs text-signal hover:text-parchment transition-colors"
                    >
                      <LeetCodeIcon size={14} />
                      <span>{("linkText" in a && a.linkText) || "Open Profile"}</span>
                      <ExternalLink size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-slate"
        >
          <div className="flex gap-2 items-center">
            <Trophy size={16} className="text-signal shrink-0" />
            <p>
              For more achievements, competitive ratings, and tech event winnings:
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={profile.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex shrink-0 items-center gap-2 rounded-xl border hairline bg-panel/40 px-4 py-3 font-mono text-xs uppercase tracking-wider text-parchment transition-colors hover:border-signal hover:bg-signal/10"
            >
              <LeetCodeIcon size={16} className="text-signal" />
              <span>LeetCode (100+ Solved)</span>
              <ExternalLink size={14} className="ml-1 opacity-50 transition-opacity group-hover:opacity-100" />
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex shrink-0 items-center gap-2 rounded-xl border hairline bg-panel/40 px-4 py-3 font-mono text-xs uppercase tracking-wider text-parchment transition-colors hover:border-signal hover:bg-signal/10"
            >
              <Linkedin size={16} className="text-signal" />
              <span>LinkedIn</span>
              <ExternalLink size={14} className="ml-1 opacity-50 transition-opacity group-hover:opacity-100" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
