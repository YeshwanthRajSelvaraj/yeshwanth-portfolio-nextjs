"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { profile } from "@/lib/data";
import SocialLink from "@/components/ui/SocialLink";
import LeetCodeIcon from "@/components/ui/LeetCodeIcon";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      "Portfolio inquiry from " + name
    )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
    setSent(true);
  }

  const contactLinks = [
    {
      icon: Mail,
      label: profile.email,
      href: `mailto:${profile.email}`,
      tooltip: "Send email",
      external: false,
    },
    {
      icon: Phone,
      label: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
      tooltip: "Call",
      external: false,
    },
    {
      icon: Linkedin,
      label: "LinkedIn Profile",
      href: profile.linkedin,
      tooltip: "View LinkedIn",
      external: true,
    },
    {
      icon: LeetCodeIcon,
      label: "LeetCode (100+ Solved)",
      href: profile.leetcode,
      tooltip: "View LeetCode Profile",
      external: true,
    },
    {
      icon: Award,
      label: "Credly Certifications",
      href: profile.credly,
      tooltip: "View Credly badges",
      external: true,
    },
    {
      icon: Github,
      label: "GitHub Profile",
      href: profile.github,
      tooltip: "View GitHub",
      external: true,
    },
  ];

  return (
    <section id="contact" className="section-shell border-b hairline px-6 py-32 lg:pl-[17rem] lg:pr-16">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow">11 · Contact</p>
        <h2 className="section-heading mt-4 max-w-xl">
          Let&apos;s discuss research, engineering, or opportunities
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="section-subheading max-w-md">
              Open to research collaborations, full-time research engineering roles, and
              conversations with teams working on AI safety, quantum computing, or applied
              security.
            </p>

            <div className="flex flex-wrap gap-2">
              <SocialLink icon={Mail} href={`mailto:${profile.email}`} label="Email" external={false} />
              <SocialLink icon={Phone} href={`tel:${profile.phone.replace(/\s/g, "")}`} label="Phone" external={false} />
              <SocialLink icon={Linkedin} href={profile.linkedin} label="LinkedIn" />
              <SocialLink icon={LeetCodeIcon} href={profile.leetcode} label="LeetCode" />
              <SocialLink icon={Github} href={profile.github} label="GitHub" />
              <SocialLink icon={Award} href={profile.credly} label="Credly" />
            </div>

            <div className="space-y-3 pt-2">
              {contactLinks.map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  whileHover={{ x: 4 }}
                  className="group flex items-center gap-4 rounded-xl border hairline px-5 py-4 transition-colors hover:border-signal hover:bg-panel/40"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-hairline bg-panel/50 text-signal transition group-hover:border-signal/40">
                    <item.icon size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-sm text-parchment">{item.label}</p>
                    <p className="mt-0.5 font-mono text-[0.6rem] uppercase tracking-wider text-slatedim opacity-0 transition group-hover:opacity-100">
                      {item.tooltip}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit}
            className="premium-card space-y-5 rounded-2xl p-6 sm:p-8"
          >
            <div>
              <label htmlFor="name" className="eyebrow">
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                type="text"
                className="mt-2 w-full rounded-lg border hairline bg-panel/40 px-4 py-3.5 text-base text-parchment outline-none focus:border-signal"
              />
            </div>
            <div>
              <label htmlFor="email" className="eyebrow">
                Your email
              </label>
              <input
                id="email"
                name="email"
                required
                type="email"
                className="mt-2 w-full rounded-lg border hairline bg-panel/40 px-4 py-3.5 text-base text-parchment outline-none focus:border-signal"
              />
            </div>
            <div>
              <label htmlFor="message" className="eyebrow">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                className="mt-2 w-full rounded-lg border hairline bg-panel/40 px-4 py-3.5 text-base text-parchment outline-none focus:border-signal"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg border border-signal bg-signal/10 px-6 py-3.5 font-mono text-xs uppercase tracking-wider text-signal transition-colors hover:bg-signal hover:text-void"
            >
              <Send size={14} /> {sent ? "Opening mail client…" : "Send message"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
