"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { profile, heroHighlights } from "@/lib/data";
import ProfilePortrait from "@/components/ProfilePortrait";
import SocialLink from "@/components/ui/SocialLink";
import ResumeButton from "@/components/ui/ResumeButton";
import { Github, Linkedin, Mail, Award } from "lucide-react";
import LeetCodeIcon from "@/components/ui/LeetCodeIcon";

import { AnimatePresence } from "framer-motion";

export default function Hero() {
  const [index, setIndex] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % profile.roles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen overflow-hidden border-b hairline px-6 pb-10 pt-28 lg:pl-[17rem] lg:pr-12 lg:pt-16"
    >
      <div className="aurora -right-20 top-10 opacity-80" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-grid bg-[size:64px_64px] opacity-20 [mask-image:radial-gradient(ellipse_at_75%_30%,black,transparent_70%)]" />

      <div className="relative mx-auto grid w-full max-w-[82rem] items-center gap-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-12">
        <div className="relative z-10 py-6">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow flex items-center gap-3"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-60" />
              <span className="relative h-2 w-2 rounded-full bg-ok" />
            </span>
            {profile.location}
          </motion.p>

          <motion.div
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.08 } } }}
            className="hero-title mt-6"
          >
            {["Yeshwanth Raj", "Selvaraj"].map((line) => (
              <div key={line} className="hero-title-line">
                <motion.h1
                  variants={{
                    hidden: { y: "100%" },
                    show: { y: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } },
                  }}
                  className="font-display text-[clamp(2.25rem,5.5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-parchment"
                >
                  {line}
                </motion.h1>
              </div>
            ))}
          </motion.div>

          <div
            className="typed-role mt-7 flex min-h-[2rem] items-center gap-2 overflow-visible font-mono text-[clamp(0.95rem,2vw,1.125rem)] text-signal"
          >
            <Sparkles size={16} className="shrink-0" />
            <span className="typed-role-text pr-1 relative flex items-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.25 }}
                >
                  {profile.roles[index]}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="section-subheading mt-7 max-w-2xl text-balance"
          >
            I build search engines, distributed services and ML infrastructure. Explore my work through six interactive demos, from repairing a stale replica to tuning inference latency.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <ResumeButton />
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#projects"
              className="group inline-flex items-center gap-2 border hairline bg-panel/40 px-6 py-4 font-mono text-xs uppercase tracking-[0.16em] text-parchment hover:border-signal"
            >
              Explore six demos
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </motion.a>
            <div className="flex items-center gap-1 pl-2">
              <SocialLink icon={Github} href={profile.github} label="GitHub" />
              <SocialLink icon={Linkedin} href={profile.linkedin} label="LinkedIn" />
              <SocialLink icon={LeetCodeIcon} href={profile.leetcode} label="LeetCode" />
              <SocialLink icon={Mail} href={`mailto:${profile.email}`} label="Email" external={false} />
              <SocialLink icon={Award} href={profile.credly} label="Credly" />
            </div>
          </motion.div>
        </div>

        <div className="relative flex flex-col items-center lg:items-end">
          <ProfilePortrait />
          <div className="relative mt-8 grid w-full max-w-[24rem] grid-cols-3 gap-4 px-2 sm:px-0 lg:max-w-[22rem]">
            {heroHighlights.map((item, i) => (
              <div key={item.label} className={`flex flex-col gap-1.5 ${i !== 0 ? 'border-l border-hairline pl-4' : ''}`}>
                <p className="font-mono text-[0.6rem] font-medium tracking-[0.1em] uppercase text-slatedim">{item.label}</p>
                <p className="font-display text-[0.95rem] font-semibold text-parchment leading-[1.2]">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-slatedim lg:flex"
      >
        <span>Scroll</span>
        <span className="h-9 w-px bg-gradient-to-b from-signal to-transparent" />
      </a>
    </section>
  );
}
