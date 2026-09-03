"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, Download, FlaskConical, Sparkles, Trophy, X } from "lucide-react";
import {
  profile,
  recruiterSummary,
  activeResearch,
  experience,
  achievements,
} from "@/lib/data";

function trackResumeDownload() {
  try {
    const count = parseInt(localStorage.getItem("resume-downloads") || "0", 10);
    localStorage.setItem("resume-downloads", String(count + 1));
    localStorage.setItem("resume-last-download", new Date().toISOString());
  } catch {
    /* ignore */
  }
}

export default function RecruiterMode() {
  const [open, setOpen] = useState(false);
  const [downloads, setDownloads] = useState(0);

  useEffect(() => {
    try {
      setDownloads(parseInt(localStorage.getItem("resume-downloads") || "0", 10));
    } catch {
      /* ignore */
    }
  }, [open]);

  function handleDownload() {
    trackResumeDownload();
    setDownloads((d) => d + 1);
  }

  return (
    <>
      <motion.button
        type="button"
        className="recruiter-fab"
        onClick={() => setOpen(true)}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        aria-label="Open quick recruiter view"
      >
        <Briefcase size={16} />
        Quick Recruiter View
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[90] bg-void/70 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ type: "spring", damping: 26, stiffness: 300 }}
              className="fixed bottom-6 right-6 z-[100] max-h-[85vh] w-[min(92vw,28rem)] overflow-y-auto rounded-2xl border border-hairline bg-panel shadow-2xl"
              role="dialog"
              aria-label="Quick recruiter view"
            >
              <div className="sticky top-0 flex items-center justify-between border-b border-hairline bg-panel/95 px-5 py-4 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <Sparkles size={16} className="text-signal" />
                  <span className="font-mono text-[0.7rem] uppercase tracking-widest text-signal">
                    Recruiter View
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="rounded-lg p-1.5 text-slate hover:bg-white/5 hover:text-parchment"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-6 p-5">
                <div>
                  <h3 className="font-display text-xl font-semibold text-parchment">
                    {profile.name}
                  </h3>
                  <p className="mt-1 text-sm text-signal">{recruiterSummary.headline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate">{profile.location}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-md border border-hairline px-2.5 py-1 font-mono text-[0.62rem] text-slatedim hover:text-parchment hover:border-signal transition"
                    >
                      GitHub ↗
                    </a>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-md border border-hairline px-2.5 py-1 font-mono text-[0.62rem] text-slatedim hover:text-parchment hover:border-signal transition"
                    >
                      LinkedIn ↗
                    </a>
                    <a
                      href={profile.leetcode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-md border border-ok/30 bg-ok/10 px-2.5 py-1 font-mono text-[0.62rem] text-ok hover:text-parchment hover:border-ok transition"
                    >
                      LeetCode (100+) ↗
                    </a>
                  </div>
                </div>

                <div>
                  <p className="eyebrow mb-3">Highlights</p>
                  <ul className="space-y-2">
                    {recruiterSummary.highlights.map((h) => (
                      <li key={h} className="flex gap-2 text-sm leading-relaxed text-slate">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="eyebrow mb-3">Core Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {recruiterSummary.coreSkills.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-hairline px-2.5 py-1 font-mono text-[0.65rem] text-slate"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="eyebrow mb-3 flex items-center gap-2">
                    <FlaskConical size={12} /> Active Research
                  </p>
                  <p className="text-sm font-medium leading-snug text-parchment">
                    {activeResearch.title}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {activeResearch.status.map((s) => (
                      <span key={s} className="status-badge text-[0.55rem]">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="eyebrow mb-3">Experience</p>
                  <ul className="space-y-3">
                    {experience.slice(0, 3).map((job) => (
                      <li key={job.role}>
                        <p className="text-sm font-medium text-parchment">{job.role}</p>
                        <p className="font-mono text-[0.65rem] text-signal">{job.org}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="eyebrow mb-3 flex items-center gap-2">
                    <Trophy size={12} /> Achievements
                  </p>
                  <div className="space-y-2">
                    {achievements.map((a) => (
                      <div key={a.title} className="rounded-lg border border-hairline p-3">
                        <p className="text-sm font-medium text-parchment">{a.title}</p>
                        <p className="mt-0.5 font-mono text-[0.6rem] text-slate">{a.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-hairline pt-4">
                  <a
                    href={profile.resumeUrl}
                    download={profile.resumeFilename}
                    onClick={handleDownload}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-signal px-4 py-3 font-mono text-[0.72rem] uppercase tracking-wider text-void transition hover:brightness-110"
                  >
                    <Download size={16} />
                    Download Resume
                  </a>
                  {downloads > 0 && (
                    <p className="mt-2 text-center font-mono text-[0.6rem] text-slatedim">
                      {downloads} download{downloads !== 1 ? "s" : ""} tracked
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
