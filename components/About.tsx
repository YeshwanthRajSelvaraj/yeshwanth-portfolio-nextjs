"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Search, X, Sparkles, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { profile, education, researchInterests, projects } from "@/lib/data";

// Mapping research interests to related project/domain context
const interestDetails: Record<
  string,
  { summary: string; relatedProject?: string; relatedProjectId?: string; category: string }
> = {
  "Quantum Machine Learning (QML)": {
    summary: "Investigating hybrid quantum-classical algorithms and parameterized quantum circuits for optimization and classification.",
    category: "Quantum Research",
  },
  "Post-Quantum Cryptography (PQC)": {
    summary: "Researching lattice-based and quantum-resistant cryptographic primitives for securing enterprise communication against Shor's algorithm.",
    category: "Cryptography & Security",
  },
  "Cloud Security & DevSecOps": {
    summary: "Architecting Zero Trust cloud perimeters across AWS and Kubernetes (EKS) with automated IAM policy auditing and WAF rule enforcement.",
    relatedProject: "Cloud IAM Forensics Framework",
    relatedProjectId: "p02",
    category: "Cloud Security",
  },
  "Zero Trust Architecture": {
    summary: "Implementing defense-in-depth access controls, least-privilege IAM policies, and continuous verification for microservices.",
    relatedProject: "Autonomous Adversarial Security Assessment System",
    relatedProjectId: "p01",
    category: "Enterprise Security",
  },
  "Graph Neural Networks (GNNs)": {
    summary: "Applying Heterogeneous Graph Transformers (HGT) and Temporal GCNs to dynamic malware detection and orbital satellite mesh routing.",
    relatedProject: "Behavioral Malware Intelligence using LLMs and API Graph Analytics",
    relatedProjectId: "p04",
    category: "Graph ML",
  },
  "Reinforcement Learning (RL)": {
    summary: "Engineering DQN agents for automated multi-stage penetration testing and attack path discovery in simulated digital twins.",
    relatedProject: "Autonomous Adversarial Security Assessment System",
    relatedProjectId: "p01",
    category: "Reinforcement Learning",
  },
  "Dynamic Malware Analysis": {
    summary: "Mining heterogeneous API call graphs, sandbox telemetry, and ~100K BMKD records with FAISS retrieval and SHAP interpretability.",
    relatedProject: "Behavioral Malware Intelligence using LLMs and API Graph Analytics",
    relatedProjectId: "p04",
    category: "Offensive & Defensive Security",
  },
  "Network Forensics & eBPF": {
    summary: "Conducting deep packet inspection (DPI) on Tor and encrypted traffic using eBPF kernel tracing, JA3 TLS fingerprinting, and IPFIX.",
    relatedProject: "TorViz – Tor & VPN Traffic Deanonymization Engine",
    relatedProjectId: "p03",
    category: "Network Forensics",
  },
  "Large Language Models (LLMs)": {
    summary: "Building domain-specific RAG pipelines, automated vulnerability triage assistants, and intelligent agentic workflows.",
    relatedProject: "AI-Driven Job Intelligence & Automation Platform",
    relatedProjectId: "p06",
    category: "Generative AI",
  },
  "Quantum Error Mitigation": {
    summary: "Benchmarking zero-noise extrapolation (ZNE) and probabilistic error cancellation (PEC) across IBM Quantum, Amazon Braket, and Azure Quantum.",
    category: "Quantum Computing",
  },
  // Fallbacks for any legacy interest names
  "Quantum Computing": {
    summary: "Evaluating NISQ-era quantum computing platforms and error mitigation strategies on IBM Quantum, Braket, and Azure Quantum.",
    category: "Quantum Research",
  },
  "Artificial Intelligence": {
    summary: "Designing deep learning, reinforcement learning, and GNN architectures with empirical rigor and verifiable defense mechanisms.",
    category: "AI & ML",
  },
  "Machine Learning": {
    summary: "Ensemble learning pipelines and interpretable ML published in IEEE Xplore with 95.35% accuracy and SHAP feature analysis.",
    category: "Applied ML",
  },
  "NISQ Systems": {
    summary: "Mitigating hardware noise and decoherence on noisy intermediate-scale quantum devices using hybrid classical-quantum pipelines.",
    category: "Quantum Computing",
  },
  "Cloud Security": {
    summary: "Enterprise cloud defense across AWS and Kubernetes (EKS) with automated threat detection and MITRE ATT&CK mapping.",
    relatedProject: "Cloud IAM Forensics Framework",
    relatedProjectId: "p02",
    category: "Cloud Security",
  },
  "AI-Assisted Optimization": {
    summary: "Applying neural network heuristics and evolutionary algorithms for real-time routing and network optimization.",
    relatedProject: "AI-Driven LEO Satellite Mesh Routing & Space Edge Computing",
    relatedProjectId: "p05",
    category: "Optimization",
  },
};

export default function About() {
  const [filter, setFilter] = useState("");
  const [selectedInterest, setSelectedInterest] = useState<string | null>(null);

  const filtered = researchInterests.filter((i) =>
    i.toLowerCase().includes(filter.toLowerCase())
  );

  const activeInterestInfo = selectedInterest ? interestDetails[selectedInterest] : null;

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

        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-[1.35fr_1.05fr]">
          {/* Left Column: Bio & Education */}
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

          {/* Right Column: Interactive Research Interests Explorer */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="rounded-2xl border hairline bg-panel/30 p-6 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between gap-2 mb-4">
              <p className="eyebrow flex items-center gap-2">
                <Sparkles size={13} className="text-signal" />
                Research interests explorer
              </p>
              {selectedInterest && (
                <button
                  onClick={() => setSelectedInterest(null)}
                  className="font-mono text-[0.65rem] text-slatedim hover:text-signal transition"
                >
                  Clear selection
                </button>
              )}
            </div>

            {/* Search Input Box */}
            <div className="relative mb-4">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slatedim pointer-events-none"
              />
              <input
                type="text"
                placeholder="Search or filter interests…"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full rounded-xl border hairline bg-panel/60 py-3 pl-10 pr-10 text-sm text-parchment placeholder:text-slatedim/70 outline-none transition focus:border-signal focus:ring-1 focus:ring-signal/30"
              />
              {filter && (
                <button
                  type="button"
                  onClick={() => setFilter("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slatedim hover:text-parchment transition"
                  aria-label="Clear filter"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Interest Tags (Clickable & Interactive) */}
            <div className="flex flex-wrap gap-2">
              <AnimatePresence>
                {filtered.map((interest) => {
                  const isSelected = selectedInterest === interest;
                  return (
                    <motion.button
                      type="button"
                      key={interest}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      onClick={() => setSelectedInterest(isSelected ? null : interest)}
                      className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all duration-200 ${
                        isSelected
                          ? "border-signal bg-signal/20 text-signal shadow-sm font-medium"
                          : "border-hairline bg-panel/40 text-slate hover:border-signal/60 hover:text-parchment hover:bg-panel/80"
                      }`}
                    >
                      {interest}
                      {isSelected && <span className="ml-1.5 text-signal font-bold">✓</span>}
                    </motion.button>
                  );
                })}
              </AnimatePresence>

              {filtered.length === 0 && (
                <div className="w-full py-6 text-center text-sm text-slatedim">
                  <p>No interests match &ldquo;{filter}&rdquo;</p>
                  <button
                    type="button"
                    onClick={() => setFilter("")}
                    className="mt-2 text-xs font-mono text-signal hover:underline"
                  >
                    Reset filter
                  </button>
                </div>
              )}
            </div>

            {/* Selected Interest Detail Card */}
            <AnimatePresence>
              {selectedInterest && activeInterestInfo && (
                <motion.div
                  initial={{ opacity: 0, y: 8, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, y: -4, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mt-5 overflow-hidden rounded-xl border border-signal/30 bg-signal/5 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[0.65rem] uppercase tracking-wider text-signal">
                      {activeInterestInfo.category}
                    </span>
                    <button
                      onClick={() => setSelectedInterest(null)}
                      className="text-slatedim hover:text-parchment text-xs"
                      aria-label="Close detail"
                    >
                      ✕
                    </button>
                  </div>
                  <h4 className="mt-1 text-sm font-semibold text-parchment">
                    {selectedInterest}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate">
                    {activeInterestInfo.summary}
                  </p>
                  {activeInterestInfo.relatedProject && (
                    <div className="mt-3 flex items-center justify-between border-t border-signal/15 pt-2">
                      <span className="font-mono text-[0.62rem] text-slatedim">
                        Related: {activeInterestInfo.relatedProject}
                      </span>
                      <a
                        href="#projects"
                        className="inline-flex items-center gap-1 font-mono text-[0.62rem] text-signal hover:underline"
                      >
                        View Project
                        <ArrowUpRight size={11} />
                      </a>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {!selectedInterest && (
              <p className="mt-4 font-mono text-[0.65rem] text-slatedim/80 text-center">
                Click on any topic to explore research summary &amp; related projects
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
