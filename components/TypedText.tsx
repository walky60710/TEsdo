"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

/** Writes the sentence in word by word when it scrolls into view.
 *  Each word fades up from a light blur and a 6px drop, staggered, so the line flows in
 *  instead of popping. Every word is laid out from the start, so nothing reflows,
 *  and screen readers get the whole sentence at once. */
export default function TypedText({
  text,
  className,
  stagger = 0.045,
}: {
  text: string;
  className?: string;
  stagger?: number;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const reduce = useReducedMotion();
  const words = text.split(" ");

  return (
    <p ref={ref} className={`typed ${className ?? ""}`} aria-label={text}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="typed-word"
          initial={reduce ? false : { opacity: 0, y: 6, filter: "blur(4px)" }}
          animate={inView || reduce ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: i * stagger }}
        >
          {w}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </p>
  );
}
