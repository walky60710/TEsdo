"use client";

import { useEffect, useRef } from "react";
import TypedText from "./TypedText";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, useMotionValue } from "motion/react";

const nav = [
  { label: "About", href: "/about" },
  { label: "Programmes", href: "/programmes" },
  { label: "Stories", href: "/stories" },
  { label: "Reports", href: "/about#accountability" },
  { label: "Contact", href: "/contact" },
];

const socials = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <>
        <rect x="2.5" y="2.5" width="15" height="15" rx="4.5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="10" cy="10" r="3.4" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="14.4" cy="5.6" r="0.9" fill="currentColor" />
      </>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <>
        <rect x="2.5" y="2.5" width="15" height="15" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M6.5 9V14M6.5 6.4V6.5M9.5 14V9M9.5 11.2C9.5 9.9 10.5 9 11.7 9C12.9 9 13.7 9.9 13.7 11.2V14"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <>
        <rect x="2" y="4.5" width="16" height="11" rx="3.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8.5 7.8V12.2L12.3 10L8.5 7.8Z" fill="currentColor" />
      </>
    ),
  },
  {
    label: "WhatsApp",
    href: "#",
    icon: (
      <>
        <path
          d="M3.5 16.5L4.5 13.1C2.9 10.4 3.6 6.9 6.3 5A6.9 6.9 0 1 1 7 15.6L3.5 16.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M7.6 7.3C7.8 9.2 9.9 11.3 11.8 11.6L12.7 10.6L11.3 9.9L10.7 10.5C9.9 10.2 9.2 9.5 8.9 8.7L9.5 8.1L8.8 6.7L7.6 7.3Z"
          fill="currentColor"
        />
      </>
    ),
  },
];

/* Footer reveal from Figma (Footer KF):
   Peek: the white sheet covers most of the orange footer, its bottom edge tilted 4.65° (Vector 2612).
   End: the edge is level with the top of the orange footer.
   --k runs 1 → 0 with scroll; CSS turns it into translate + rotate on the sheet. */
export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.45", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 260, damping: 42, mass: 0.35, restDelta: 0.0005 });
  const k = useTransform(smooth, [0, 1], [1, 0]);
  const zero = useMotionValue(0);

  useEffect(() => {
    const footer = ref.current;
    const body = bodyRef.current;
    if (!footer || !body) return;
    const ro = new ResizeObserver(() => {
      footer.style.setProperty("--bh", `${body.offsetHeight}px`);
    });
    ro.observe(body);
    return () => ro.disconnect();
  }, []);

  return (
    <motion.footer ref={ref} className="footer" style={{ "--k": reduce ? zero : k } as never}>
      <div className="footer-sheet" aria-hidden />

      <div className="footer-panel">
        <p className="footer-eyebrow">[ ONE CHILD AT A TIME ]</p>
        <TypedText
          className="footer-request"
          text="We don’t need you to save the world. One child, one year: a seat in class, a hot meal and a doctor who checks in. It starts at ₹1,000 a month. Could you be the reason a child stays in school?"
        />
        <div className="footer-actions">
          <a href="/donate">+ DONATE</a>
          <a href="/volunteer">+ VOLUNTEER</a>
          <a href="/contact">+ WRITE TO US</a>
        </div>
      </div>

      <div className="footer-body" ref={bodyRef}>
        <p className="footer-wordmark" aria-hidden>
          YOGEEK SHIKSHA
        </p>
        <div className="footer-bar">
          <nav className="footer-links" aria-label="Footer">
            {nav.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="footer-socials">
            {socials.map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} className="social">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
                  {s.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>
        <div className="footer-legal">
          <span>© 2026 Yogeek Shiksha Foundation · Section 8 · 80G · 12A</span>
          <a href="mailto:support@yogeek.live">support@yogeek.live</a>
          <a href="tel:+917827982002">+91 78279 82002</a>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </motion.footer>
  );
}
