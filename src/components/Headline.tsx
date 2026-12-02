"use client";

import { motion, useReducedMotion } from "framer-motion";

// Same command structure in both paths, so Framer Motion can morph one into the other:
// the scribble over "hard" untangles into a straight strike line.
const SCRIBBLE = "M6 52 C40 10 60 80 92 40 C124 0 140 80 150 56 C160 32 200 70 214 30";
const STRAIGHT = "M6 48 C40 48 60 48 92 48 C124 48 140 48 150 48 C160 48 200 48 214 48";

export function Headline() {
  const reduce = useReducedMotion();

  return (
    <h1 className="font-display text-[52px] font-extrabold leading-[0.98] tracking-[-2px] md:text-[72px] md:tracking-[-2.5px] xl:text-[84px] xl:tracking-[-3px]">
      I make{" "}
      <span className="relative inline-block text-[#8A93A0]">
        hard
        <svg aria-hidden="true" viewBox="0 0 220 90" className="absolute -left-[6%] top-[8%] h-[0.95em] w-[112%] overflow-visible">
          {reduce ? (
            <path d={STRAIGHT} fill="none" stroke="#E8962E" strokeWidth={7} strokeLinecap="round" />
          ) : (
            <motion.path
              d={SCRIBBLE}
              fill="none"
              stroke="#E8962E"
              strokeWidth={7}
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1, d: [SCRIBBLE, SCRIBBLE, STRAIGHT] }}
              transition={{
                pathLength: { duration: 0.9, delay: 0.3, ease: "easeInOut" },
                d: { duration: 2.4, times: [0, 0.55, 1], delay: 0.3, ease: "easeInOut" },
              }}
            />
          )}
        </svg>
      </span>{" "}
      things{" "}
      <span className="relative inline-block text-denim">
        simple.
        <motion.span
          aria-hidden="true"
          className="absolute bottom-[-0.08em] left-[0.05em] right-[0.25em] h-[0.09em] origin-left rounded-full bg-lamp"
          initial={reduce ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 2.5, ease: "easeOut" }}
        />
      </span>
    </h1>
  );
}
