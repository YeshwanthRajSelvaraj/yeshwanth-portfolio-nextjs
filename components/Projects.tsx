"use client";

import Systems from "./Systems";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { profile, projects } from "@/lib/data";

function Architecture({ index }: { index: number }) {
  const nodes =
    index % 3 === 0
      ? ["Agent", "Twin", "Detect"]
      : index % 3 === 1
        ? ["Ingest", "Graph", "Alert"]
        : ["Signal", "Model", "Route"];
  return (
    <div
      className="relative mt-6 flex h-20 items-center justify-between overflow-hidden border-y border-hairline px-3"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-grid bg-[size:18px_18px] opacity-25" />
      {nodes.map((node, i) => (
        <div key={node} className="relative z-10 flex items-center">
          <div className="rounded-sm border border-hairline bg-void/80 px-2.5 py-1.5 font-mono text-[0.62rem] uppercase tracking-wider text-slate">
            {node}
          </div>
          {i < nodes.length - 1 && (
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.15 }}
              className="absolute left-full h-px w-8 origin-left bg-gradient-to-r from-signal/70 to-hairline sm:w-12"
            />
          )}
        </div>
      ))}
    </div>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [4, -4]), {
    stiffness: 160,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-4, 4]), {
    stiffness: 160,
    damping: 20,
  });

  return (
    <motion.article
      ref={ref}
      onPointerMove={(e) => {
        const box = ref.current?.getBoundingClientRect();
        if (box) {
          mx.set((e.clientX - box.left) / box.width);
          my.set((e.clientY - box.top) / box.height);
        }
      }}
      onPointerLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay: (index % 2) * 0.08 }}
      className="premium-card group relative flex min-h-[23rem] flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-7"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/0 to-transparent transition-all duration-500 group-hover:via-signal/70" />
      <div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-slatedim">
            Case study / {project.id}
          </span>
          <div className="flex gap-2">
            <a
              href={project.github}
              aria-label={`${project.name} on GitHub`}
              className="p-2 text-slate hover:text-signal"
            >
              <Github size={15} />
            </a>
            <a
              href={project.demo}
              aria-label={`${project.name} live demo`}
              className="p-2 text-slate hover:text-signal"
            >
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <h3 className="mt-7 max-w-md font-display text-2xl font-semibold leading-tight text-parchment">
          {project.name}
        </h3>
        <p className="mt-2 font-mono text-[0.62rem] uppercase tracking-wider text-signal">
          {project.tag}
        </p>
        <Architecture index={index} />
        <p className="mt-5 text-base leading-relaxed text-slate">{project.description}</p>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-hairline bg-panel/40 px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-wider text-slatedim"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-shell border-b hairline px-6 py-32 lg:pl-[17rem] lg:pr-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">05 · Selected systems</p>
            <h2 className="section-heading mt-4">Systems in action</h2>
          </div>
          <p className="section-subheading max-w-sm">
            Explore six interactive demos. Each result links to the code, test conditions and instructions for reproducing it locally.
          </p>
        </div>
        <Systems />
        <h2 className="mt-24 font-display text-3xl font-semibold text-parchment">More research projects</h2>
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col items-start gap-4 border-t border-hairline pt-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-sm text-slate">
            For more projects and open-source work, explore my GitHub profile.
          </p>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-signal transition hover:text-parchment"
          >
            <Github size={16} />
            Explore GitHub
            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
