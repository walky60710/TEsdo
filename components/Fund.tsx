"use client";

import { motion } from "motion/react";
import Reveal from "./Reveal";

const parts = [
  {
    pct: 85,
    title: "Direct programme delivery",
    body: "Teachers, classrooms, meals, uniforms and health checks for every enrolled child.",
    tone: "signal",
  },
  {
    pct: 10,
    title: "Outreach & expansion",
    body: "Reaching new districts, onboarding partner schools and running volunteer drives.",
    tone: "peach",
  },
  {
    pct: 5,
    title: "Operations & platform",
    body: "Admin, payments, the website and the reports that keep every rupee visible.",
    tone: "ink",
  },
];

export default function Fund() {
  return (
    <section className="fund" id="fund" aria-labelledby="fund-title">
      <div className="wrap">
        <Reveal className="fund-head">
          <div>
            <p className="eyebrow">Where your money goes</p>
            <h2 id="fund-title" className="display">
              EVERY RUPEE,
              <br />
              ACCOUNTED FOR
            </h2>
          </div>
          <span className="badge">Payments by Stripe</span>
        </Reveal>

        <motion.div
          className="fund-bar"
          role="img"
          aria-label="85% programme delivery, 10% outreach and expansion, 5% operations"
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          whileInView={{ clipPath: "inset(0 0% 0 0)" }}
          viewport={{ once: true, margin: "0px 0px -120px 0px" }}
          transition={{ duration: 1.1, ease: [0.23, 1, 0.32, 1] }}
        >
          {parts.map((p) => (
            <div key={p.pct} className={`fund-seg tone-${p.tone}`} style={{ flexGrow: p.pct }}>
              {p.pct}%
            </div>
          ))}
        </motion.div>

        <div className="fund-legend">
          {parts.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <p className="fund-legend-title">
                <span className={`swatch tone-${p.tone}`} aria-hidden />
                <span>
                  {p.pct}%&nbsp;&nbsp;{p.title}
                </span>
              </p>
              <p className="muted">{p.body}</p>
            </Reveal>
          ))}
        </div>

        <div className="fund-actions">
          <a className="btn btn-signal" href="#contact">
            Donate
          </a>
          <a className="btn btn-outline" href="#">
            Read the 2024–25 report
          </a>
        </div>
      </div>
    </section>
  );
}
