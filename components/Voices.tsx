"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import Reveal from "./Reveal";

/*
  Voices
  Desktop + tablet: the full-bleed video (Figma 14) shrinks through the Figma 15 box (760x560 on 1440x900)
  into the focused slot of the strip (Figma 16). Plays once when the section is mostly on screen.
  Phone: the same shrink lands in a vertical 9:16 card. The strip is a swipeable row that snaps each card
  to the centre; the centre card is full size and the rest step down like the desktop strip (Voices / Strip).
*/

const strip = [
  { src: "/images/photo-4.jpg", size: "xs" },
  { src: "/images/hero.jpg", size: "s" },
  { src: "/images/photo-1.jpg", size: "m" },
  { src: "/images/photo-2.jpg", size: "focus" },
  { src: "/images/photo-3.jpg", size: "m" },
  { src: "/images/photo-4.jpg", size: "s" },
  { src: "/images/hero.jpg", size: "xs" },
];
const FOCUS = 3;
const VIDEO_SRC = "/images/photo-2.jpg";
const PHONE = 810;
const ease = [0.77, 0, 0.175, 1] as const;

// Phone carousel geometry
const CARD_W = 216; // 9:16 centre card
const CARD_H = 384;
const SLOT = 132; // scroll distance per card
const GAP = 12;
// Visible size by distance from centre, in proportion to the desktop strip (260x340 → 168x184 → 96x112 → 48x64)
const SIZES = [
  [CARD_W, CARD_H],
  [CARD_W * (168 / 260), CARD_H * (184 / 340)],
  [CARD_W * (96 / 260), CARD_H * (112 / 340)],
  [CARD_W * (48 / 260), CARD_H * (64 / 340)],
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}
function sizeAt(d: number) {
  const a = Math.min(Math.abs(d), SIZES.length - 1);
  const i = Math.floor(a);
  const t = a - i;
  const lo = SIZES[i];
  const hi = SIZES[Math.min(i + 1, SIZES.length - 1)];
  return [lerp(lo[0], hi[0], t), lerp(lo[1], hi[1], t)];
}
// Packed centre offset for a card d steps from the middle: half widths + gaps, so spacing stays 12px at any size.
function packedOffset(d: number) {
  const sign = Math.sign(d);
  const a = Math.abs(d);
  let x = 0;
  let k = 0;
  while (k + 1 <= a) {
    x += SIZES[Math.min(k, 3)][0] / 2 + GAP + SIZES[Math.min(k + 1, 3)][0] / 2;
    k++;
  }
  const t = a - k;
  if (t > 0) x += t * (SIZES[Math.min(k, 3)][0] / 2 + GAP + SIZES[Math.min(k + 1, 3)][0] / 2);
  return sign * x;
}

function usePhone() {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const q = window.matchMedia(`(max-width: ${PHONE - 0.02}px)`);
    const f = () => setPhone(q.matches);
    f();
    q.addEventListener("change", f);
    return () => q.removeEventListener("change", f);
  }, []);
  return phone;
}

export default function Voices() {
  const sectionRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const coverRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const phone = usePhone();
  const reduce = useReducedMotion();
  const inView = useInView(sectionRef, { once: true, amount: 0.6 });
  const [played, setPlayed] = useState(false);

  // Phone: lay the cards out around the centre on every scroll frame (transform + clip-path only).
  useLayoutEffect(() => {
    const el = stripRef.current;
    if (!el) return;
    const cards = cardRefs.current;
    if (!phone) {
      cards.forEach((c) => {
        if (!c) return;
        c.style.transform = "";
        c.style.clipPath = "";
        c.style.zIndex = "";
      });
      return;
    }
    let raf = 0;
    // Which card sits under the middle of the row, as a fractional index (read from the real geometry,
    // so padding or rounding can never push the "centre" card off-centre).
    const centreIndex = () => {
      const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
      return (el.scrollLeft + el.clientWidth / 2 - pad - SLOT / 2) / SLOT;
    };
    const layout = () => {
      raf = 0;
      const c = centreIndex();
      cards.forEach((card, i) => {
        if (!card) return;
        const d = i - c;
        const [w, h] = sizeAt(d);
        const shift = packedOffset(d) - d * SLOT;
        card.style.transform = `translateX(${shift}px)`;
        card.style.clipPath = `inset(${(CARD_H - h) / 2}px ${(CARD_W - w) / 2}px)`;
        card.style.zIndex = String(10 - Math.round(Math.abs(d)));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(layout);
    };
    {
      // start on the featured video
      const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
      el.scrollLeft = pad + FOCUS * SLOT + SLOT / 2 - el.clientWidth / 2;
    }
    layout();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [phone]);

  // Full-bleed video shrinks into the focused card, once.
  useEffect(() => {
    if (!inView || played) return;
    const section = sectionRef.current;
    const cover = coverRef.current;
    const pill = pillRef.current;
    const slot = cardRefs.current[FOCUS];
    if (!section || !cover || !slot) return;
    if (reduce) {
      setPlayed(true);
      return;
    }
    const s = section.getBoundingClientRect();
    const target = slot.getBoundingClientRect();
    // Start: the part of the section that fills the screen right now ("full screen", Figma 14)
    const screenTop = Math.max(0, -s.top);
    const screenH = Math.min(window.innerHeight, s.bottom) - Math.max(0, s.top);
    const start = { top: screenTop, left: 0, w: s.width, h: screenH };
    // Figma 15: a 760x560 box at (340,142) on a 1440x900 screen
    const mid = {
      top: screenTop + screenH * (142 / 900),
      left: s.width * (340 / 1440),
      w: s.width * (760 / 1440),
      h: screenH * (560 / 900),
    };
    // Figma 16: exactly the focused card
    const end = { top: target.top - s.top, left: target.left - s.left, w: target.width, h: target.height };
    const pillH = pill?.offsetHeight ?? 31;
    const place = (t: number) => {
      const a = t < 0.5 ? start : mid;
      const b = t < 0.5 ? mid : end;
      const k = t < 0.5 ? t / 0.5 : (t - 0.5) / 0.5;
      const top = lerp(a.top, b.top, k);
      const left = lerp(a.left, b.left, k);
      const w = lerp(a.w, b.w, k);
      const h = lerp(a.h, b.h, k);
      // The box itself resizes (it is out of flow, so nothing else reflows) and the image keeps object-fit: cover,
      // so the crop ends exactly like the card underneath and the hand-off is invisible.
      cover.style.top = `${top}px`;
      cover.style.left = `${left}px`;
      cover.style.width = `${w}px`;
      cover.style.height = `${h}px`;
      if (pill) {
        const scale = lerp(1, 0.73, t);
        pill.style.transform = `translate(12px, ${h - 12 - pillH * scale}px) scale(${scale})`;
      }
    };
    place(0);
    const controls = animate(0, 1, {
      duration: 1.6,
      ease,
      onUpdate: place,
      onComplete: () => setPlayed(true),
    });
    return () => controls.stop();
  }, [inView, played, phone, reduce]);

  return (
    <section ref={sectionRef} className="voices" id="voices" aria-labelledby="voices-title">
      <div className="wrap voices-inner">
        <Reveal>
          <h2 id="voices-title" className="display center">
            ACROSS INDIA,
            <br />
            CHILDREN ARE SHOWING UP
          </h2>
        </Reveal>

        <div
          ref={stripRef}
          className="voices-strip"
          role={phone ? "region" : undefined}
          aria-label={phone ? "Voices, swipe to see more" : undefined}
          tabIndex={phone ? 0 : undefined}
        >
          {strip.map((s, i) => (
            <div key={i} className={`voice voice-${s.size}`} data-index={i}>
              <div
                className="voice-media"
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src} alt="" />
                {i === FOCUS && (
                  <span className="voice-play" aria-hidden>
                    <svg width="14" height="16" viewBox="0 0 14 16">
                      <path d="M1 1.5V14.5L13 8L1 1.5Z" fill="currentColor" />
                    </svg>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="voices-route" aria-hidden>
          <span>From the first visit</span>
          <svg width="160" height="10" viewBox="0 0 160 10" fill="none">
            <path d="M1 5H158M158 5L153 1M158 5L153 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          <span>to the last school day</span>
        </div>

        <p className="lead center voices-body">
          Parents, teachers, volunteers and the children themselves tell us what changed: a full plate before class, a
          seat that stays theirs and someone who comes back every day. That is our promise, in their words.
        </p>

        <a className="btn btn-outline btn-icon" href="/stories">
          Hear their stories
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
            <rect width="20" height="20" fill="currentColor" />
            <path d="M8.5 6L12.5 10L8.5 14" stroke="#F9F7F3" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          </svg>
        </a>
      </div>

      {!played && !reduce && (
        <div ref={coverRef} className="voices-cover" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={VIDEO_SRC} alt="" />
          <span ref={pillRef} className="voices-sound">
            Sound off · Tap for sound
          </span>
        </div>
      )}
    </section>
  );
}
