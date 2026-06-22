"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GitFork, Star, BookMarked, Users2 } from "lucide-react";
import { githubUsername } from "@/lib/data";

type GhUser = {
  public_repos: number;
  followers: number;
  following: number;
};

export default function GithubStats() {
  const [user, setUser] = useState<GhUser | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`https://api.github.com/users/${githubUsername}`)
      .then((res) => {
        if (!res.ok) throw new Error("not found");
        return res.json();
      })
      .then((data) => setUser(data))
      .catch(() => setError(true));
  }, []);

  const stats = [
    { label: "Public repos", value: user?.public_repos, icon: BookMarked },
    { label: "Followers", value: user?.followers, icon: Users2 },
    { label: "Following", value: user?.following, icon: GitFork },
  ];

  return (
    <section id="github" className="border-b hairline px-6 py-24 lg:pl-[17rem] lg:pr-16">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow">08 · activity</p>
        <h2 className="mt-3 font-display text-3xl italic text-parchment sm:text-4xl">
          GitHub footprint
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.3fr]">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-3 gap-px overflow-hidden border hairline bg-hairline sm:grid-rows-1"
          >
            {stats.map((s) => (
              <div key={s.label} className="bg-void p-5">
                <s.icon size={16} className="text-signal" />
                <p className="mt-4 font-display text-2xl text-parchment">
                  {error ? "—" : s.value ?? "···"}
                </p>
                <p className="eyebrow mt-1">{s.label}</p>
              </div>
            ))}
            <div className="col-span-3 flex items-center gap-2 border-t hairline bg-void p-4">
              <Star size={14} className="text-signal" />
              <a
                href={`https://github.com/${githubUsername}`}
                className="font-mono text-[12px] text-slate hover:text-signal"
              >
                github.com/{githubUsername}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="overflow-hidden border hairline bg-panel/40 p-2"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://github-readme-stats.vercel.app/api?username=${githubUsername}&show_icons=true&theme=transparent&hide_border=true&title_color=C97A3D&icon_color=C97A3D&text_color=E9E6DD`}
              alt={`${githubUsername} GitHub stats`}
              className="w-full"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
