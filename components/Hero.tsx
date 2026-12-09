"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  cubicBezier,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

/** Same curve as the Figma prototype: ease-in-out (0.77, 0, 0.175, 1). */
const inOut = cubicBezier(0.77, 0, 0.175, 1);

/* Keyframes from Figma (Hero v2 KF), as % of the stage below the 56px nav.
   Start: 580×696 photo centred · Mid: 900×792 · End: full bleed. */
const STOPS = [0, 0.45, 1];
const INSET_TOP = [5.6, 2.8, 0];
const INSET_BOTTOM = [12.7, 4.2, 0];
const INSET_SIDE_WIDE = [29.86, 18.75, 0];
const INSET_SIDE_NARROW = [10, 5, 0];

function useNarrow() {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 809px)");
    const set = () => setNarrow(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  return narrow;
}

const STEPS = ["1", "2", "3", "4"];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const narrow = useNarrow();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Light smoothing so the scrub never feels steppy on a mouse wheel.
  const smooth = useSpring(scrollYProgress, { stiffness: 260, damping: 42, mass: 0.35, restDelta: 0.0005 });
  const fixedEnd = useMotionValue(1);
  const p = reduce ? fixedEnd : smooth;

  const ease = { ease: [inOut, inOut] };
  const top = useTransform(p, STOPS, INSET_TOP, ease);
  const bottom = useTransform(p, STOPS, INSET_BOTTOM, ease);
  const side = useTransform(p, STOPS, narrow ? INSET_SIDE_NARROW : INSET_SIDE_WIDE, ease);
  const clipPath = useMotionTemplate`inset(${top}% ${side}% ${bottom}% ${side}%)`;

  const serve = useTransform(p, [0, 0.35], [1, 0]);
  const reach = useTransform(p, [0.2, 0.45, 0.75], [0, 0.25, 0]);

  const barOpacity = useTransform(p, [0, 0.45, 0.8], [1, 0.4, 0]);
  const barY = useTransform(p, [0.45, 0.8], [0, 60]);

  const shade = useTransform(p, [0.62, 0.95], [0, 1]);
  const contentOpacity = useTransform(p, [0.72, 1], [0, 1]);
  const contentY = useTransform(p, [0.72, 1], [24, 0]);
  const contentEvents = useTransform(p, (v) => (v > 0.85 ? "auto" : "none"));

  const [step, setStep] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setStep(Math.min(3, Math.floor(v * 4)));
  });

  return (
    <section ref={ref} className="hero" id="top" aria-label="Introduction">
      <div className="hero-stage">
        <div className="hero-brick" aria-hidden />

        <motion.span className="hero-word" style={{ opacity: serve }} aria-hidden>
          SERVE
        </motion.span>
        <motion.span className="hero-word" style={{ opacity: reach }} aria-hidden>
          REACH
        </motion.span>

        <motion.div className="hero-image" style={{ clipPath }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hero.jpg" alt="Five children at one of our centres, smiling at the camera" />
          <motion.div className="hero-shade" style={{ opacity: shade }} aria-hidden />
        </motion.div>

        <motion.div
          className="hero-content"
          style={{ opacity: contentOpacity, y: contentY, pointerEvents: contentEvents }}
        >
          <h1 className="hero-headline">
            SCHOOL, A MEAL
            <br />
            AND A CHECK-UP.
          </h1>
          <p className="hero-line">
            We run free centres across India where children learn, eat and see a doctor in one place.
          </p>
          <div className="hero-actions">
            <a className="btn btn-signal" href="/donate">
              Donate
            </a>
            <a className="btn btn-ghost-light" href="/volunteer">
              Volunteer with us
            </a>
          </div>
        </motion.div>

        <motion.div className="hero-bar" style={{ opacity: barOpacity, y: barY }} aria-hidden>
          <span className="hero-bar-label">NOW:</span>
          <span className="hero-bar-title">How we reach every child</span>
          <span className="hero-bar-steps">
            {STEPS.map((s, i) => (
              <span key={s} data-active={i === step}>
                {s}
              </span>
            ))}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
