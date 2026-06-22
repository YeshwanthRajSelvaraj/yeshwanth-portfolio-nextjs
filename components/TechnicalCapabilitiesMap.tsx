"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { capabilityClusters, capabilityConnections } from "@/lib/data";

export default function TechnicalCapabilitiesMap() {
  const [active, setActive] = useState<string | null>(null);

  const clusterMap = useMemo(
    () => Object.fromEntries(capabilityClusters.map((c) => [c.id, c])),
    []
  );

  const activeCluster = active ? clusterMap[active] : null;

  const isConnected = (id: string) =>
    active &&
    active !== id &&
    capabilityConnections.some(
      ([a, b]) => (a === active && b === id) || (b === active && a === id)
    );

  const isLineActive = (a: string, b: string) =>
    active && (a === active || b === active);

  return (
    <div className="capabilities-map premium-card mt-14 overflow-hidden rounded-2xl p-6 sm:p-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Technical Capabilities Map</p>
          <p className="section-subheading mt-3 max-w-xl">
            Interconnected research and engineering domains across AI, quantum, cloud,
            and systems.
          </p>
        </div>
        <AnimatePresence mode="wait">
          {activeCluster && (
            <motion.div
              key={activeCluster.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="rounded-xl border border-hairline bg-panel/50 px-4 py-3 sm:max-w-xs"
            >
              <p className="font-mono text-[0.62rem] uppercase tracking-wider text-signal">
                {activeCluster.label}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate">
                {activeCluster.skills.slice(0, 4).join(" · ")}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="constellation-stage relative mx-auto aspect-square max-h-[36rem] min-h-[22rem] w-full max-w-3xl">
        {/* Orbital rings */}
        <motion.div 
          animate={{ rotate: 360 }} 
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute inset-[8%] rounded-full border border-signal/10" 
        />
        <motion.div 
          animate={{ rotate: -360 }} 
          transition={{ duration: 65, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute inset-[22%] rounded-full border border-dashed border-signal/20" 
        />
        <motion.div 
          animate={{ rotate: 360 }} 
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute inset-[36%] rounded-full border border-signal/10" 
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(var(--signal-rgb),0.08),transparent_65%)]" />

        {/* Connection lines */}
        <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
          <g>
            {capabilityConnections.map(([a, b]) => {
              const ca = clusterMap[a];
              const cb = clusterMap[b];
              if (!ca || !cb) return null;
              const lit = isLineActive(a, b);
              return (
                <motion.line
                  key={`${a}-${b}`}
                  x1={`${ca.x}%`}
                  y1={`${ca.y}%`}
                  x2={`${cb.x}%`}
                  y2={`${cb.y}%`}
                  stroke={
                    lit
                      ? "rgba(var(--signal-rgb), 0.55)"
                      : "rgba(var(--signal-rgb), 0.14)"
                  }
                  strokeWidth={lit ? 1.2 : 0.7}
                  initial={false}
                  animate={{ opacity: lit ? 1 : 0.7 }}
                  transition={{ duration: 0.3 }}
                />
              );
            })}
          </g>
          {/* Radial spokes from center to each node when one is active */}
          {activeCluster &&
            capabilityConnections
              .filter(([a, b]) => a === active || b === active)
              .map(([a, b]) => {
                const other = a === active ? clusterMap[b] : clusterMap[a];
                if (!other) return null;
                return (
                  <motion.line
                    key={`spoke-${a}-${b}`}
                    x1="50%"
                    y1="50%"
                    x2={`${other.x}%`}
                    y2={`${other.y}%`}
                    stroke="rgba(var(--signal-rgb), 0.08)"
                    strokeWidth={0.5}
                    strokeDasharray="3 4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  />
                );
              })}
        </svg>

        {/* Center hub */}
        <div className="absolute left-1/2 top-1/2 z-10 flex h-[4.5rem] w-[4.5rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-signal/25 bg-void/90 text-center shadow-[0_0_40px_rgba(var(--signal-rgb),0.1)] backdrop-blur-sm sm:h-24 sm:w-24">
          <span className="px-2 font-mono text-[0.55rem] uppercase leading-tight tracking-[0.12em] text-signal sm:text-[0.6rem]">
            {activeCluster ? activeCluster.label : "Capabilities"}
          </span>
        </div>

        {/* Cluster nodes */}
        {capabilityClusters.map((cluster, i) => {
          const isActive = active === cluster.id;
          const connected = isConnected(cluster.id);

          return (
            <motion.button
              key={cluster.id}
              type="button"
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className={`constellation-node absolute z-20 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap ${
                isActive
                  ? "constellation-node-active"
                  : connected
                    ? "constellation-node-connected"
                    : ""
              }`}
              style={{ left: `${cluster.x}%`, top: `${cluster.y}%` }}
              onMouseEnter={() => setActive(cluster.id)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(cluster.id)}
              onBlur={() => setActive(null)}
            >
              {cluster.label}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
