"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Clock, Microscope, ArrowUpRight, ExternalLink, BookOpen, Layers } from "lucide-react";
import { activeResearch, publication } from "@/lib/data";

export default function Research() {
  const [activeTab, setActiveTab] = useState<"published" | "frontier" | "all">("published");

  return (
    <section
      id="research"
      className="section-shell border-b hairline px-6 py-32 lg:pl-[17rem] lg:pr-16"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <p className="eyebrow flex items-center gap-2">
          <Microscope size={14} className="text-signal" /> 04 · Research
        </p>
        <div className="mt-4 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <h2 className="section-heading max-w-2xl">Research output</h2>
          <p className="section-subheading max-w-sm">
            Quantum error mitigation on QaaS platforms, applied machine learning published in IEEE Xplore, and empirical systems research.
          </p>
        </div>

        {/* Research Navigation Tabs */}
        <div className="mt-10 flex flex-wrap items-center gap-2 border-b border-hairline pb-4">
          <button
            type="button"
            onClick={() => setActiveTab("published")}
            className={`group inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs transition-all ${
              activeTab === "published"
                ? "border border-ok/40 bg-ok/10 text-ok font-medium shadow-sm"
                : "border border-hairline bg-panel/40 text-slate hover:border-ok/30 hover:text-parchment"
            }`}
          >
            <CheckCircle2 size={14} className={activeTab === "published" ? "text-ok" : "text-slatedim"} />
            <span>Published Paper (IEEE Xplore)</span>
            <span className="rounded-full bg-ok/20 px-2 py-0.5 text-[0.62rem] text-ok font-semibold">
              Live
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("frontier")}
            className={`group inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs transition-all ${
              activeTab === "frontier"
                ? "border border-signal/40 bg-signal/10 text-signal font-medium shadow-sm"
                : "border border-hairline bg-panel/40 text-slate hover:border-signal/30 hover:text-parchment"
            }`}
          >
            <Clock size={14} className={activeTab === "frontier" ? "text-signal" : "text-slatedim"} />
            <span>Current Research Frontier (Quantum QaaS)</span>
            <span className="rounded-full bg-signal/20 px-2 py-0.5 text-[0.62rem] text-signal font-semibold">
              Active
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`group inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 font-mono text-xs transition-all ${
              activeTab === "all"
                ? "border border-parchment/40 bg-white/10 text-parchment font-medium shadow-sm"
                : "border border-hairline bg-panel/30 text-slatedim hover:text-slate hover:border-hairline"
            }`}
          >
            <Layers size={13} />
            <span>View Both</span>
          </button>
        </div>

        {/* Tabbed Content Display */}
        <div className="mt-8 space-y-8">
          <AnimatePresence mode="wait">
            {/* 1. PUBLISHED RESEARCH CARD (IEEE XPLORE) */}
            {(activeTab === "published" || activeTab === "all") && (
              <motion.article
                key="published-card"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="premium-card relative overflow-hidden rounded-2xl border border-ok/30 bg-gradient-to-br from-panel/90 via-panel/60 to-ok/5 p-7 sm:p-9 shadow-lg"
              >
                {/* Accent glow line */}
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-ok/80 via-signal/60 to-transparent" />

                {/* Top Meta Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="eyebrow text-ok font-semibold tracking-wider">
                      {publication.label}
                    </span>
                    <span className="h-3 w-px bg-hairline" />
                    <span className="flex items-center gap-1.5 font-mono text-xs text-ok font-medium">
                      <CheckCircle2 size={13} className="shrink-0" />
                      {publication.venue}
                    </span>
                  </div>

                  {publication.link && (
                    <a
                      href={publication.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 rounded-xl border border-ok/40 bg-ok/15 px-4 py-2 font-mono text-xs font-medium text-ok transition-all hover:border-ok hover:bg-ok/25 hover:shadow-md hover:text-parchment"
                    >
                      <BookOpen size={14} className="shrink-0" />
                      <span>Open on IEEE Xplore</span>
                      <ExternalLink size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  )}
                </div>

                {/* Paper Title */}
                <h3 className="mt-6 font-display text-xl font-semibold leading-snug text-parchment sm:text-2xl lg:text-[1.65rem]">
                  {publication.link ? (
                    <a
                      href={publication.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-start gap-2 hover:text-signal transition-colors"
                    >
                      <span>{publication.title}</span>
                      <ArrowUpRight
                        size={20}
                        className="mt-1 shrink-0 text-signal opacity-80 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                      />
                    </a>
                  ) : (
                    publication.title
                  )}
                </h3>

                {/* Abstract */}
                <p className="mt-4 text-sm leading-relaxed text-slate sm:text-base sm:leading-relaxed">
                  {publication.abstract}
                </p>

                {/* Research Topics (Properly Sized & Formatted) */}
                {publication.areas && (
                  <div className="mt-6 border-t border-hairline/60 pt-5">
                    <p className="eyebrow mb-3 text-[0.65rem]">Core Methodologies &amp; Focus Areas</p>
                    <div className="flex flex-wrap gap-2">
                      {publication.areas.map((area) => (
                        <span
                          key={area}
                          className="rounded-lg border border-hairline bg-panel/70 px-3 py-1.5 text-xs text-slate transition-colors hover:border-signal/40 hover:text-parchment"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Verified Metrics Grid */}
                {publication.metrics && (
                  <div className="mt-7 grid grid-cols-2 gap-3 border-t border-hairline/60 pt-6 sm:grid-cols-4">
                    {publication.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-hairline/80 bg-panel/50 p-4 transition-all hover:border-ok/30"
                      >
                        <p className="font-display text-2xl font-bold text-parchment">{metric.value}</p>
                        <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-wider text-slatedim">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Direct Document Footer Bar */}
                {publication.link && (
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-hairline/70 bg-panel/40 px-4 py-3 text-xs text-slate">
                    <span className="font-mono text-[0.7rem] text-slatedim">
                      IEEE Document ID: <strong className="text-parchment font-mono">{publication.documentId || "11646411"}</strong>
                    </span>
                    <a
                      href={publication.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-ok hover:underline"
                    >
                      <span>ieeexplore.ieee.org/document/11646411</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                )}
              </motion.article>
            )}

            {/* 2. CURRENT RESEARCH FRONTIER CARD */}
            {(activeTab === "frontier" || activeTab === "all") && (
              <motion.article
                key="frontier-card"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="premium-card rounded-2xl border border-hairline bg-panel/40 p-7 sm:p-9 shadow-lg"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="eyebrow">{activeResearch.label}</p>
                  <div className="flex flex-wrap gap-2">
                    {activeResearch.status.map((s) => (
                      <span key={s} className="status-badge">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="mt-6 font-display text-xl font-semibold leading-snug text-parchment sm:text-2xl">
                  {activeResearch.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate sm:text-base sm:leading-relaxed">
                  {activeResearch.abstract}
                </p>

                {/* Topics with Fixed Sizing & Spacing */}
                {activeResearch.areas && (
                  <div className="mt-6 border-t border-hairline/60 pt-5">
                    <p className="eyebrow mb-3 text-[0.65rem]">Frontier Topics &amp; Platforms</p>
                    <div className="flex flex-wrap gap-2">
                      {activeResearch.areas.map((area) => (
                        <span
                          key={area}
                          className="rounded-lg border border-hairline bg-panel/70 px-3 py-1.5 text-xs text-slate transition-colors hover:border-signal/40 hover:text-parchment"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Timeline */}
                {activeResearch.timeline && (
                  <div className="mt-8 border-t border-hairline pt-6">
                    <p className="eyebrow mb-4">Research timeline</p>
                    <div className="flex flex-wrap items-center gap-x-1 gap-y-3">
                      {activeResearch.timeline.map((phase, i) => (
                        <div key={phase.phase} className="flex items-center">
                          <div className="flex items-center gap-2">
                            <span
                              className={`flex h-6 w-6 items-center justify-center rounded-full border ${
                                phase.status === "complete"
                                  ? "border-ok bg-ok/10 text-ok"
                                  : phase.status === "active"
                                    ? "border-signal bg-signal/10 text-signal"
                                    : "border-hairline text-slatedim"
                              }`}
                            >
                              {phase.status === "complete" ? (
                                <CheckCircle2 size={12} />
                              ) : phase.status === "active" ? (
                                <Clock size={12} />
                              ) : (
                                <span className="font-mono text-[0.55rem]">{i + 1}</span>
                              )}
                            </span>
                            <span className="font-mono text-[0.68rem] text-slate">{phase.phase}</span>
                          </div>
                          {i < activeResearch.timeline.length - 1 && (
                            <span className="mx-3 hidden h-px w-6 bg-hairline sm:inline-block" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
