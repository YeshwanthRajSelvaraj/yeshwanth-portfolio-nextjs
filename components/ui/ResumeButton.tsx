"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownToLine } from "lucide-react";
import { profile } from "@/lib/data";

export default function ResumeButton({ className = "" }: { className?: string }) {
  const [downloading, setDownloading] = useState(false);

  function handleClick() {
    setDownloading(true);
    setTimeout(() => setDownloading(false), 1200);
  }

  return (
    <motion.a
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      href={profile.resumeUrl}
      download={profile.resumeFilename}
      onClick={handleClick}
      className={`group inline-flex items-center gap-2 bg-parchment px-6 py-4 font-mono text-xs uppercase tracking-[0.16em] text-void transition-colors hover:bg-signal ${className}`}
    >
      <motion.span
        animate={downloading ? { y: [0, 3, 0] } : { y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <ArrowDownToLine
          size={15}
          className={`transition-transform ${downloading ? "translate-y-0.5" : "group-hover:translate-y-0.5"}`}
        />
      </motion.span>
      Resume
    </motion.a>
  );
}
