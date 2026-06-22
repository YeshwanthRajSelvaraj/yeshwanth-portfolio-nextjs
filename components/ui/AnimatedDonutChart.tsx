"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type DonutItem = { label: string; value: number; color?: string };

type AnimatedDonutChartProps = {
  data: DonutItem[];
  size?: number;
  strokeWidth?: number;
  className?: string;
};

const DEFAULT_COLORS = [
  "#C97A3D",
  "#E9B17C",
  "#6FA888",
  "#8B8D94",
  "#425268",
  "#8A5530",
];

export default function AnimatedDonutChart({
  data,
  size = 160,
  strokeWidth = 12,
  className = "",
}: AnimatedDonutChartProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className={`flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:gap-6 ${className}`}>
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90 overflow-visible">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={strokeWidth}
          />
          {data.map((item, i) => {
            const pct = item.value / total;
            const dash = pct * circumference;
            const currentOffset = offset;
            offset += dash;
            const color = item.color ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length];
            const isHovered = hovered === i;
            return (
              <motion.circle
                key={item.label}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={color}
                strokeWidth={isHovered ? strokeWidth + 4 : strokeWidth}
                strokeDasharray={`${dash} ${circumference - dash}`}
                strokeDashoffset={-currentOffset}
                strokeLinecap="round"
                className="donut-segment cursor-pointer"
                initial={{ strokeDasharray: `0 ${circumference}` }}
                whileInView={{ strokeDasharray: `${dash} ${circumference - dash}` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{ opacity: hovered !== null && !isHovered ? 0.4 : 1 }}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-2xl font-semibold text-parchment">
            {hovered !== null ? data[hovered].value : total}
          </span>
          <span className="font-mono text-[0.6rem] uppercase tracking-wider text-slate">
            {hovered !== null ? data[hovered].label : "Total"}
          </span>
        </div>
      </div>
      <ul className="flex flex-wrap gap-x-4 gap-y-2 sm:flex-col">
        {data.map((item, i) => (
          <li
            key={item.label}
            className="flex items-center gap-2 font-mono text-[0.7rem] text-slate"
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: item.color ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length] }}
            />
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
