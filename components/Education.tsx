"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  MapPin,
  Calendar,
  BookOpen,
  Trophy,
  ChevronDown,
  Sparkles,
  Users,
  Award,
} from "lucide-react";
import { educationEntries } from "@/lib/data";
import type { EducationEntry } from "@/lib/data";

function InstitutionMonogram({ entry }: { entry: EducationEntry }) {
  const initials = entry.institutionShort
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();
  const isCurrent = !!entry.status;
  return (
    <div className={`edu-institution-badge ${isCurrent ? "edu-institution-badge-active" : ""}`}>
      <span className="edu-institution-monogram">{initials}</span>
    </div>
  );
}

function ExpandableSection({
  title,
  icon: Icon,
  children,
  defaultOpen = false,
}: {
  title: string;
  icon: typeof BookOpen;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="edu-expandable">
      <button
        onClick={() => setOpen((v) => !v)}
        className="edu-expandable-trigger"
        aria-expanded={open}
      >
        <Icon size={14} className="text-signal shrink-0" />
        <span className="edu-expandable-label">{title}</span>
        <ChevronDown
          size={14}
          className={`edu-expandable-chevron ${open ? "edu-expandable-chevron-open" : ""}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="edu-expandable-content">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Education() {
  return (
    <section
      id="education"
      className="section-shell border-b hairline px-6 py-32 lg:pl-[17rem] lg:pr-16"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <p className="eyebrow">02 · education</p>
        <div className="mt-4 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <h2 className="section-heading">Academic foundations</h2>
          <p className="section-subheading max-w-md">
            Building strong foundations in computer science, AI research, and
            cybersecurity through rigorous academics and continuous learning.
          </p>
        </div>

        {/* Timeline */}
        <div className="edu-timeline mt-14">
          {educationEntries.map((entry, i) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className="edu-timeline-item"
            >
              {/* Timeline connector */}
              <div className="edu-timeline-rail">
                <div
                  className={`edu-timeline-dot ${
                    entry.status ? "edu-timeline-dot-active" : ""
                  }`}
                />
                {i < educationEntries.length - 1 && (
                  <div className="edu-timeline-line" />
                )}
              </div>

              {/* Card */}
              <div className="edu-card">
                {/* Card header */}
                <div className="edu-card-header">
                  <InstitutionMonogram entry={entry} />
                  <div className="flex-1 min-w-0">
                    <h3 className="edu-degree">{entry.degree}</h3>
                    <p className="edu-field">{entry.field}</p>
                  </div>
                  {entry.status && entry.statusBadge && (
                    <div className="edu-status-badge">
                      <span className="edu-status-pulse" />
                      <span>
                        {entry.status} · {entry.statusBadge}
                      </span>
                    </div>
                  )}
                </div>

                {/* Institution & period */}
                <div className="edu-meta-row">
                  <div className="edu-meta-item">
                    <GraduationCap size={13} />
                    <span>{entry.institution}</span>
                  </div>
                  <div className="edu-meta-item">
                    <MapPin size={13} />
                    <span>{entry.location}</span>
                  </div>
                  <div className="edu-meta-item">
                    <Calendar size={13} />
                    <span>{entry.period}</span>
                  </div>
                </div>

                {/* Performance scores */}
                {entry.performance && (
                  <div className="edu-performance-row">
                    {entry.performance.map((p) => (
                      <div key={p.label} className="edu-performance-card">
                        <span className="edu-performance-value">{p.value}</span>
                        <span className="edu-performance-label">{p.label}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Specialization */}
                {entry.specialization && (
                  <div className="edu-specialization">
                    <BookOpen size={13} className="text-signal shrink-0 mt-0.5" />
                    <p>{entry.specialization}</p>
                  </div>
                )}

                {/* Background */}
                {entry.background && (
                  <p className="edu-background">{entry.background}</p>
                )}

                {/* Focus areas */}
                {entry.focusAreas && entry.focusAreas.length > 0 && (
                  <ExpandableSection
                    title="Academic Focus Areas"
                    icon={BookOpen}
                    defaultOpen={true}
                  >
                    <div className="edu-tag-grid">
                      {entry.focusAreas.map((area) => (
                        <span key={area} className="edu-tag">
                          {area}
                        </span>
                      ))}
                    </div>
                  </ExpandableSection>
                )}

                {/* Highlights */}
                {entry.highlights && entry.highlights.length > 0 && (
                  <ExpandableSection
                    title="Highlights & Achievements"
                    icon={Trophy}
                    defaultOpen={true}
                  >
                    <ul className="edu-highlights-list">
                      {entry.highlights.map((h) => (
                        <li key={h} className="edu-highlight-item">
                          <Sparkles size={12} className="text-signal shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </ExpandableSection>
                )}

                {/* Activities */}
                {entry.activities && entry.activities.length > 0 && (
                  <ExpandableSection
                    title="Activities & Involvement"
                    icon={Users}
                    defaultOpen={false}
                  >
                    <ul className="edu-highlights-list">
                      {entry.activities.map((a) => (
                        <li key={a} className="edu-highlight-item">
                          <Award size={12} className="text-signal shrink-0 mt-0.5" />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </ExpandableSection>
                )}

                {/* Skills developed */}
                {entry.skillsDeveloped && entry.skillsDeveloped.length > 0 && (
                  <ExpandableSection
                    title="Skills Developed"
                    icon={BookOpen}
                    defaultOpen={false}
                  >
                    <div className="edu-tag-grid">
                      {entry.skillsDeveloped.map((skill) => (
                        <span key={skill} className="edu-tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </ExpandableSection>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
