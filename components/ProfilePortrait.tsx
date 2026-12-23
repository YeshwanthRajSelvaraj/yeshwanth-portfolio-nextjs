"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, type MotionValue } from "framer-motion";
import { FlaskConical } from "lucide-react";

export default function ProfilePortrait() {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="portrait-frame relative mx-auto w-full max-w-[16.5rem] sm:max-w-[18.5rem] lg:ml-auto lg:mr-0 lg:max-w-[21rem]"
    >
      <div className="portrait-spotlight portrait-spotlight-subtle" aria-hidden="true" />
      <div className="portrait-glow-border portrait-glow-subtle" aria-hidden="true" />

      <div className="portrait-depth relative z-[1] p-[2px]">
        <div className="portrait-inner portrait-inner-fit">
          {!imgError ? (
            <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-panel">
              <Image
                src="/images/yeshwanth-original.jpeg"
                alt="Yeshwanth Raj Selvaraj, AI Research Engineer"
                fill
                priority
                quality={95}
                sizes="(max-width: 768px) 280px, 336px"
                onError={() => setImgError(true)}
                className="portrait-image object-cover"
                style={{ objectPosition: "center 15%" }}
              />
            </div>
          ) : (
            <div className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-panel via-panel2 to-void p-8">
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-signal/30 bg-signal/10">
                <FlaskConical size={40} className="text-signal" />
              </div>
              <div className="text-center">
                <p className="font-display text-xl font-semibold text-parchment">Y.R.S.</p>
                <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-widest text-slate">
                  AI Research · Quantum Computing
                </p>
              </div>
            </div>
          )}
          <div className="portrait-scientist-overlay portrait-overlay-subtle" aria-hidden="true" />
        </div>
      </div>
    </motion.div>
  );
}
