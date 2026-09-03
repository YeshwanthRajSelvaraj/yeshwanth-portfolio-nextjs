"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BadgeCheck,
  Shield,
  Cloud,
  Brain,
  Code2,
  ExternalLink,
  Award,
  CheckCircle2,
} from "lucide-react";
import { certificationGroups, certificationStats, profile } from "@/lib/data";
import type { CertificationGroup } from "@/lib/data";

const categoryMeta: Record<
  string,
  { label: string; icon: typeof Shield; gradient: string }
> = {
  all: {
    label: "All Credentials",
    icon: Award,
    gradient: "from-signal/20 to-signal/5",
  },
  security: {
    label: "Security",
    icon: Shield,
    gradient: "from-red-500/20 to-red-500/5",
  },
  cloud: {
    label: "Cloud",
    icon: Cloud,
    gradient: "from-blue-500/20 to-blue-500/5",
  },
  ai: {
    label: "AI / ML",
    icon: Brain,
    gradient: "from-purple-500/20 to-purple-500/5",
  },
  dsa: {
    label: "DSA / CS",
    icon: Code2,
    gradient: "from-emerald-500/20 to-emerald-500/5",
  },
};

const stats = [
  {
    label: "Total Certifications",
    value: certificationStats.total,
    icon: Award,
    color: "text-signal",
  },
  {
    label: "Security",
    value: certificationStats.security,
    icon: Shield,
    color: "text-red-400",
  },
  {
    label: "Cloud",
    value: certificationStats.cloud,
    icon: Cloud,
    color: "text-blue-400",
  },
  {
    label: "AI / ML",
    value: certificationStats.ai,
    icon: Brain,
    color: "text-purple-400",
  },
];

/* ---- Issuer brand logo as styled monogram ---- */
function IssuerBadge({ group }: { group: CertificationGroup }) {
  const initials = group.issuerShort
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <div
      className="cert-issuer-badge"
      style={
        {
          "--issuer-color": group.color,
        } as React.CSSProperties
      }
    >
      <span className="cert-issuer-monogram">{initials}</span>
    </div>
  );
}

export default function Certifications() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredGroups =
    activeCategory === "all"
      ? certificationGroups
      : certificationGroups
          .map((g) => ({
            ...g,
            certs: g.certs.filter((c) => c.category === activeCategory),
          }))
          .filter((g) => g.certs.length > 0);

  return (
    <section
      id="certifications"
      className="section-shell border-b hairline px-6 py-32 lg:pl-[17rem] lg:pr-16"
    >
      <div className="mx-auto max-w-6xl">
        {/* ---- Header ---- */}
        <p className="eyebrow">08 · credentials &amp; certifications</p>
        <div className="mt-4 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <h2 className="section-heading">Verified credentials</h2>
          <p className="section-subheading max-w-md">
            Professional certifications across cloud, AI, cybersecurity, and
            foundational computer science, verified and issued by industry
            leaders.
          </p>
        </div>

        {/* ---- Stats Dashboard ---- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="cert-stats-grid mt-14"
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="cert-stat-card"
              >
                <div className={`cert-stat-icon ${stat.color}`}>
                  <Icon size={20} strokeWidth={1.8} />
                </div>
                <div className="cert-stat-value">{stat.value}</div>
                <div className="cert-stat-label">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ---- Category Filters ---- */}
        <div className="cert-filter-bar mt-12">
          {Object.entries(categoryMeta).map(([key, meta]) => {
            const Icon = meta.icon;
            return (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                className={`cert-filter-pill ${
                  activeCategory === key ? "cert-filter-pill-active" : ""
                }`}
              >
                <Icon size={14} />
                <span>{meta.label}</span>
              </button>
            );
          })}
        </div>

        {/* ---- Certification Groups ---- */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="mt-10 grid gap-6 md:grid-cols-2"
          >
            {filteredGroups.map((group, gi) => (
              <motion.div
                key={group.issuer}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: gi * 0.08 }}
                className="cert-group-card"
                style={
                  {
                    "--issuer-color": group.color,
                  } as React.CSSProperties
                }
              >
                {/* Group header */}
                <div className="cert-group-header">
                  <IssuerBadge group={group} />
                  <div className="flex-1 min-w-0">
                    <h3 className="cert-group-title">{group.issuer}</h3>
                    <p className="cert-group-count">
                      {group.certs.length} credential
                      {group.certs.length > 1 ? "s" : ""}
                    </p>
                  </div>
                  <div className="cert-verified-badge">
                    <CheckCircle2 size={12} />
                    <span>Verified</span>
                  </div>
                </div>

                {/* Accent line */}
                <div
                  className="cert-group-accent"
                  style={{ background: group.color }}
                />

                {/* Certs list */}
                <div className="cert-list">
                  {group.certs.map((cert, ci) => (
                    <motion.div
                      key={cert.name}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: gi * 0.08 + ci * 0.04 }}
                      className="cert-item"
                    >
                      <div className="cert-item-icon">
                        <BadgeCheck size={16} strokeWidth={2} />
                      </div>
                      <div className="cert-item-content">
                        <p className="cert-item-name">{cert.name}</p>
                        <div className="cert-item-meta">
                          <span className="cert-item-year">{cert.year}</span>
                          <span className="cert-item-category">
                            {categoryMeta[cert.category]?.label || cert.category}
                          </span>
                          {cert.credentialId && (
                            <span className="cert-item-id font-mono text-[0.6rem] text-slatedim">
                              ID: {cert.credentialId}
                            </span>
                          )}
                        </div>
                      </div>
                      {cert.verifyUrl && (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cert-verify-link"
                          aria-label={`Verify ${cert.name} credential`}
                        >
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* ---- Credential Note ---- */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="cert-footer-note mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div className="flex gap-2">
            <BadgeCheck size={16} className="text-signal shrink-0 mt-1" />
            <p>
              All certifications are professionally issued, verified credentials.
              No self-reported ratings, progress bars, or arbitrary skill scores.
            </p>
          </div>
          
          <a
            href={profile.credly}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex shrink-0 items-center gap-2 rounded-xl border hairline bg-panel/40 px-4 py-3 font-mono text-xs uppercase tracking-wider text-parchment transition-colors hover:border-signal hover:bg-signal/10"
          >
            <Award size={16} className="text-signal" />
            <span>View and verify on Credly</span>
            <ExternalLink size={14} className="ml-1 opacity-50 transition-opacity group-hover:opacity-100" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
