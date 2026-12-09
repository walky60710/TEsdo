"use client";

import { motion, type HTMLMotionProps } from "motion/react";

const easeOut = [0.23, 1, 0.32, 1] as const;

type Props = HTMLMotionProps<"div"> & { delay?: number };

/** Rises 20px and fades in once, when the block first enters the viewport. */
export default function Reveal({ delay = 0, children, ...rest }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.6, ease: easeOut, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
