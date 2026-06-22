"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Briefcase,
  FlaskConical,
  FolderKanban,
  GraduationCap,
  Home,
  Mail,
  Microscope,
  Trophy,
  User,
  Wrench,
} from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

const sections = [
  { id: "hero", label: "Intro", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "research", label: "Research", icon: Microscope },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "skills", label: "Capabilities", icon: Wrench },
  { id: "certifications", label: "Certifications", icon: Award },
  { id: "achievements", label: "Achievements", icon: Trophy },
  { id: "impact", label: "Impact", icon: FlaskConical },
  { id: "contact", label: "Contact", icon: Mail },
];

export default function Nav() {
  const [active, setActive] = useState("hero");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0 }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <nav
        aria-label="Section navigation"
        className={`nav-rail fixed left-0 top-0 z-40 hidden h-screen w-[17rem] flex-col justify-between border-r hairline px-6 py-10 transition-all duration-300 lg:flex ${
          scrolled ? "nav-rail-scrolled" : ""
        }`}
      >
        <div>
          <a href="#hero" className="block font-display text-xl font-semibold text-parchment">
            Y.R.S.
          </a>
          <p className="eyebrow mt-1.5">Research &amp; Engineering</p>
        </div>

        <ul className="space-y-1">
          {sections.map((s, i) => {
            const Icon = s.icon;
            const isActive = active === s.id;
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={`nav-link group ${isActive ? "nav-link-active" : ""}`}
                >
                  <span className="nav-link-indicator" aria-hidden="true" />
                  <Icon size={16} className="nav-link-icon shrink-0" />
                  <span className="flex-1">{s.label}</span>
                  <span className="nav-link-index">{String(i + 1).padStart(2, "0")}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="space-y-5 font-mono text-[0.68rem] text-slatedim">
          <ThemeToggle />
        </div>
      </nav>

      <div
        className={`fixed inset-x-0 top-0 z-40 flex items-center justify-between border-b hairline px-5 py-4 transition-all duration-300 lg:hidden ${
          scrolled ? "glass shadow-lg" : "bg-void/90 glass"
        }`}
      >
        <a href="#hero" className="font-display text-lg font-semibold text-parchment">
          Y.R.S.
        </a>
        <div className="flex items-center gap-3">
          <ThemeToggle compact />
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="font-mono text-[0.68rem] uppercase tracking-widest text-slate"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-x-0 top-[57px] z-30 border-b hairline bg-void px-5 py-6 lg:hidden"
        >
          <ul className="space-y-3">
            {sections.map((s, i) => {
              const Icon = s.icon;
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 font-mono text-sm ${
                      active === s.id ? "text-signal" : "text-slate"
                    }`}
                  >
                    <Icon size={16} />
                    <span className="text-slatedim">{String(i + 1).padStart(2, "0")}</span>
                    <span>{s.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </motion.div>
      )}
    </>
  );
}
