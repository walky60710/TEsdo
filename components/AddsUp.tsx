"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

/* "What ₹1,000 a month pays for" — a pinned scroll scene told as a running total.
   Each scroll step adds one line to the sum; the caption says what that step means,
   the big italic figure keeps the tally. */
const STEPS = [
  {
    n: "01.",
    figure: "₹850",
    line: "Classes, a hot meal and check-ups for one child",
    caption: "Most of it goes straight to the child.",
    total: 850,
    unit: "so far",
    img: "/images/photo-1.jpg",
    tall: true,
  },
  {
    n: "02.",
    figure: "₹100",
    line: "Finding the next child who needs a seat",
    caption: "Some of it finds the next child.",
    total: 950,
    unit: "so far",
    img: "/images/photo-2.jpg",
  },
  {
    n: "03.",
    figure: "₹50",
    line: "Admin, and the audited report you can read",
    caption: "A little keeps us accountable to you.",
    total: 1000,
    unit: "so far",
    img: "/images/photo-3.jpg",
    tall: true,
  },
  {
    n: "04.",
    figure: "= ₹1,000",
    line: "One child's month: school, food and a doctor",
    caption: "Together, that's one month.",
    total: 1000,
    unit: "a month",
    img: "/images/photo-4.jpg",
  },
  {
    n: "05.",
    figure: "× 12",
    line: "A full school year, one child kept in class",
    caption: "Twelve months, one school year.",
    total: 12000,
    unit: "a year",
    img: "/images/hero.jpg",
    tall: true,
  },
];

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

function useStatic() {
  // no pin on phones, short screens or reduced motion: the whole sum is shown at once
  const reduce = useReducedMotion();
  const [small, setSmall] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px), (max-height: 640px)");
    const set = () => setSmall(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  return Boolean(reduce) || small;
}

export default function AddsUp() {
  const ref = useRef<HTMLElement>(null);
  const isStatic = useStatic();
  const [step, setStep] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 260, damping: 42, mass: 0.35, restDelta: 0.0005 });
  const dot = useTransform(smooth, [0.04, 0.92], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setStep(Math.max(0, Math.min(STEPS.length - 1, Math.floor(v * STEPS.length * 1.02))));
  });

  const active = isStatic ? STEPS.length - 1 : step;
  const current = STEPS[active];

  // the tally counts up (or jumps to ×12) instead of swapping text
  const [shown, setShown] = useState(current.total);
  const last = useRef(current.total);
  useEffect(() => {
    if (isStatic) {
      setShown(current.total);
      last.current = current.total;
      return;
    }
    const c = animate(last.current, current.total, {
      duration: 0.6,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: setShown,
    });
    last.current = current.total;
    return () => c.stop();
  }, [current.total, isStatic]);

  return (
    <section
      ref={ref}
      className="adds"
      data-static={isStatic}
      aria-labelledby="adds-title"
      style={{ height: isStatic ? "auto" : `${STEPS.length * 60 + 100}vh` }}
    >
      <div className="adds-stage">
        <div className="wrap adds-inner">
          <h2 id="adds-title" className="adds-eyebrow">
            What ₹1,000 a month pays for
          </h2>

          <div className="adds-track" aria-hidden>
            <span>01.</span>
            <i>
              <motion.b style={{ left: isStatic ? "100%" : dot }} />
            </i>
            <span>05.</span>
          </div>

          <ol className="adds-items">
            {STEPS.map((s, i) => (
              <li
                key={s.n}
                className={`add ${s.tall ? "add-tall" : ""}`}
                data-seen={i <= active}
                data-active={i === active}
              >
                <div className="add-photo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.img} alt="" />
                </div>
                <div className="add-label">
                  <span className="add-n">{s.n}</span>
                  <p>
                    <strong>{s.figure}</strong>
                    <span>{s.line}</span>
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="adds-foot">
            <p className="adds-caption" aria-live="polite" key={active}>
              {current.caption}
            </p>
            <p className="adds-total">
              <span className="adds-total-label">Adds up to</span>
              <span className="adds-total-figure">
                {inr(shown)}
                <small> {current.unit}</small>
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
