"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "@/lib/content";

const ScanScene = dynamic(() => import("./ScanScene"), {
  ssr: false,
  loading: () => <div className="h-full w-full" />,
});

export default function Hero() {
  const reduce = useReducedMotion();
  const [findings, setFindings] = useState(0);
  const [webgl, setWebgl] = useState(true);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      setWebgl(!!(c.getContext("webgl2") || c.getContext("webgl")));
    } catch {
      setWebgl(false);
    }
  }, []);

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] as const },
        };

  return (
    <section className="relative overflow-hidden border-b rule">
      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-page grid-cols-1 items-center gap-6 px-5 pb-14 pt-10 md:px-8 lg:grid-cols-[1.15fr_1fr] lg:pt-0">
        <div className="relative z-10 order-2 lg:order-1">
          <motion.h1 className="display text-[clamp(3.6rem,12.5vw,9.6rem)]" {...rise(0.1)}>
            Prem
            <br />
            Gore
          </motion.h1>
          <motion.p className="mt-7 max-w-[30ch] text-[clamp(1.25rem,2.3vw,1.65rem)] font-medium leading-snug" style={{ fontVariationSettings: '"wdth" 108' }} {...rise(0.35)}>
            I used to build web apps. Now I break them, so they ship safer.
          </motion.p>
          <motion.p className="mt-4 max-w-[50ch] text-muted" {...rise(0.5)}>
            {profile.role} at {profile.company}, {profile.location}. Former full-stack developer, still building
            websites for clients.
          </motion.p>
          <motion.div className="mt-9 flex flex-wrap gap-3" {...rise(0.65)}>
            <a href="#projects" className="btn btn-primary">See my projects</a>
            <a href="#services" className="btn btn-ghost">Hire me for a website</a>
          </motion.div>
        </div>

        <div className="relative order-1 h-[46svh] min-h-[300px] lg:order-2 lg:h-[78svh]">
          {webgl ? (
            <ScanScene onFindings={setFindings} still={!!reduce} />
          ) : (
            <StaticLattice />
          )}
          {!reduce && webgl && (
            <p className="note pointer-events-none absolute bottom-3 right-2 text-lg md:bottom-10 md:right-4" aria-live="off">
              scan pass: {findings} {findings === 1 ? "finding" : "findings"} flagged
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

function StaticLattice() {
  return (
    <svg viewBox="0 0 200 200" className="mx-auto h-full max-h-[420px] w-auto" aria-hidden>
      <circle cx="100" cy="100" r="80" fill="none" stroke="#17141F" strokeOpacity=".3" />
      <ellipse cx="100" cy="100" rx="80" ry="28" fill="none" stroke="#17141F" strokeOpacity=".25" />
      <ellipse cx="100" cy="100" rx="28" ry="80" fill="none" stroke="#17141F" strokeOpacity=".25" />
      <ellipse cx="100" cy="70" rx="73" ry="14" fill="none" stroke="#FF5B14" />
      <circle cx="132" cy="64" r="4" fill="#FF5B14" />
      <circle cx="74" cy="118" r="4" fill="#FF5B14" />
    </svg>
  );
}
