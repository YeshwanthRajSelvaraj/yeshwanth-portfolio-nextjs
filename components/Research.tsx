"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Clock, Microscope, ArrowUpRight, ExternalLink } from "lucide-react";
import { activeResearch, publication } from "@/lib/data";

function ResearchCard({
  label,
  venue,
  title,
  link,
  abstract,
  areas,
  status,
  timeline,
  metrics,
  delay = 0,
}: {
  label: string;
  venue?: string;
  title: string;
  link?: string;
  abstract: string;
  areas?: string[];
  status?: string[];
  timeline?: typeof activeResearch.timeline;
  metrics?: { label: string; value: string }[];
  delay?: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="premium-card rounded-2xl p-7 sm:p-9"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="eyebrow">{label}</p>
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full border border-ok/30 bg-ok/10 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-wider text-ok transition hover:border-ok hover:bg-ok/20"
          >
            <span>Read on IEEE Xplore</span>
            <ExternalLink size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        )}
      </div>

      {venue && (
        <p className="mt-4 flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ok">
          <CheckCircle2 size={14} />
          {venue}
        </p>
      )}
      {status && (
        <div className="mt-4 flex flex-wrap gap-2">
          {status.map((s) => (
            <span key={s} className="status-badge">
              {s}
            </span>
          ))}
        </div>
      )}
      <h3 className="mt-5 max-w-3xl font-display text-xl font-semibold leading-snug text-parchment sm:text-2xl">
        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 hover:text-signal transition-colors"
          >
            <span>{title}</span>
            <ArrowUpRight size={18} className="shrink-0 text-signal opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        ) : (
          title
        )}
      </h3>
      <p className="section-subheading mt-4 max-w-3xl">{abstract}</p>

      {areas && (
        <div className="mt-5 flex flex-wrap gap-2">
          {areas.map((area) => (
            <span
              key={area}
              className="rounded-full border border-hairline px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-wider text-slate"
            >
              {area}
            </span>
          ))}
        </div>
      )}

      {timeline && (
        <div className="mt-8 border-t border-hairline pt-6">
          <p className="eyebrow mb-4">Research timeline</p>
          <div className="flex flex-wrap items-center gap-x-1 gap-y-3">
            {timeline.map((phase, i) => (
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
                {i < timeline.length - 1 && (
                  <span className="mx-3 hidden h-px w-6 bg-hairline sm:inline-block" />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {metrics && (
        <div className="mt-8 grid grid-cols-2 gap-3 border-t border-hairline pt-6 sm:max-w-sm">
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-lg border border-hairline bg-panel/30 p-4">
              <p className="font-display text-2xl font-semibold text-parchment">{metric.value}</p>
              <p className="mt-1 font-mono text-[0.62rem] uppercase tracking-wider text-slate">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      )}
    </motion.article>
  );
}

export default function Research() {
  return (
    <section
      id="research"
      className="section-shell border-b hairline px-6 py-32 lg:pl-[17rem] lg:pr-16"
    >
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow flex items-center gap-2">
          <Microscope size={14} /> 04 · Research
        </p>
        <div className="mt-4 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <h2 className="section-heading max-w-2xl">Research output</h2>
          <p className="section-subheading max-w-sm">
            Quantum error mitigation, applied machine learning, and systems research with
            reproducible methodology.
          </p>
        </div>

        <div className="mt-14 space-y-6">
          <ResearchCard
            label={activeResearch.label}
            title={activeResearch.title}
            abstract={activeResearch.abstract}
            areas={activeResearch.areas}
            status={activeResearch.status}
            timeline={activeResearch.timeline}
          />
          <ResearchCard
            label={publication.label}
            venue={publication.venue}
            title={publication.title}
            link={publication.link}
            abstract={publication.abstract}
            metrics={publication.metrics}
            delay={0.08}
          />
        </div>
      </div>
    </section>
  );
}

