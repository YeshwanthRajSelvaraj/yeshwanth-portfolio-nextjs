"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type BarItem = { label: string; value: number; max?: number };

type AnimatedBarChartProps = {
  data: BarItem[];
  className?: string;
  showValues?: boolean;
};

export default function AnimatedBarChart({
  data,
  className = "",
  showValues = true,
}: AnimatedBarChartProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const maxVal = Math.max(...data.map((d) => d.max ?? d.value), 1);

  return (
    <div className={`space-y-3 ${className}`}>
      {data.map((item, i) => {
        const pct = ((item.max ? item.value / item.max : item.value) / maxVal) * 100;
        const isHovered = hovered === i;
        return (
          <div
            key={item.label}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            className="group"
          >
            <div className="mb-1.5 flex items-center justify-between gap-3">
              <span
                className={`font-mono text-[0.72rem] uppercase tracking-wider transition-colors ${
                  isHovered ? "text-signal" : "text-slate"
                }`}
              >
                {item.label}
              </span>
              {showValues && (
                <span className="font-mono text-[0.72rem] tabular-nums text-parchment">
                  {item.max ? `${item.value}/${item.max}` : item.value}
                </span>
              )}
            </div>
            <div className="progress-track h-2 overflow-hidden">
              <motion.div
                className="chart-bar-fill h-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: pct / 100 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                style={{ opacity: isHovered ? 1 : 0.85 }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
