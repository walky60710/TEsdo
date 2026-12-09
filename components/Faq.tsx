"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const items = [
  {
    q: "What is Yogeek Shiksha Foundation?",
    a: "We’re a non-profit that runs learning programmes for children in underserved communities, with volunteers and local teachers working side by side.",
  },
  {
    q: "Where does my donation go?",
    a: "85% pays for teaching, meals, uniforms and health checks. 10% goes to reaching new districts, and 5% covers admin, payments and our reports.",
  },
  {
    q: "Can I volunteer with you?",
    a: "Yes. You can teach, help at a centre or give a skill like design or accounts. Write to us and tell us what you’d like to do.",
  },
  {
    q: "Will I get a receipt for my donation?",
    a: "Yes. We email an 80G receipt after every donation, so you can claim the tax deduction.",
  },
  {
    q: "How do I know my money is used well?",
    a: "An independent firm audits us every year, and we publish the full annual report with numbers from every centre.",
  },
  {
    q: "How can I reach the team?",
    a: "Write to support@yogeek.live or call +91 78279 82002. We reply within two working days.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="faq" aria-labelledby="faq-title">
      <div className="wrap">
        <Reveal className="faq-head">
          <p className="eyebrow">Questions</p>
          <h2 id="faq-title" className="display center">
            BEFORE YOU GIVE
          </h2>
          <p className="faq-sub">
            Straight answers about where your money goes, how we work and how to reach us. If your question isn&rsquo;t
            here, write to us and we&rsquo;ll reply within two working days.
          </p>
        </Reveal>
        <div className="faq-list">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={it.q} className="faq-item" data-open={isOpen}>
                <h3>
                  <button
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{it.q}</span>
                    <svg className="faq-icon" width="20" height="20" viewBox="0 0 20 20" aria-hidden>
                      <path d="M10 4V16M4 10H16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="faq-answer">
                  <div>
                    <p>{it.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
