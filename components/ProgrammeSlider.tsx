"use client";

import { useEffect, useRef, useState } from "react";

const slides = [
  {
    kicker: "01 / 04 · SCHOOL, K–12",
    title: "A full school day,\nsix days a week.",
    big: "Mon–Sat",
    bigNote: "Classes for\nages 4 to 17",
    card: "School",
    metric: "Children enrolled",
    value: "[N]",
    tags: ["Reading", "Maths", "English"],
    points: [
      "Trained local teachers run reading, maths, science and English in small groups.",
      "Books and uniforms are free, so cost never keeps a child out of class.",
    ],
    tone: "signal",
    img: "/images/photo-3.jpg",
  },
  {
    kicker: "02 / 04 · HEALTH CHECK-UPS",
    title: "A doctor sees every\nchild, every [3] months.",
    big: "₹0",
    bigNote: "Cost to\nfamilies",
    card: "Health",
    metric: "Check-ups per child, each year",
    value: "[4]",
    tags: ["Eyes", "Teeth", "Growth"],
    points: [
      "Height, weight, eyes, teeth and hearing are checked at the centre.",
      "Medicines and specialist visits at [partner clinic] are paid for by us.",
    ],
    tone: "peach",
    img: "/images/photo-4.jpg",
  },
  {
    kicker: "03 / 04 · DIGITAL LEARNING",
    title: "Practice at their\nown pace, after class.",
    big: "3",
    bigNote: "Centres with\na computer lab",
    card: "Digital",
    metric: "Devices per centre",
    value: "[20]",
    tags: ["Tablets", "Lab", "Typing"],
    points: [
      "Tablets with offline lessons in Hindi and English, so weak internet doesn't stop practice.",
      "Basic computer skills: typing, search and staying safe online.",
    ],
    tone: "kraft",
    img: "/images/photo-1.jpg",
  },
  {
    kicker: "04 / 04 · MEALS AND KITS",
    title: "A hot meal every\nschool day.",
    big: "₹850",
    bigNote: "Of every ₹1,000\ngoes to programmes",
    card: "Meals",
    metric: "Hot meals per school day",
    value: "1",
    tags: ["Meal", "Kit", "Hygiene"],
    points: [
      "Cooked fresh at the centre: roti or rice, dal and vegetables.",
      "A kit every term with notebooks, pencils, a uniform, soap and a water bottle.",
    ],
    tone: "signal",
    img: "/images/photo-2.jpg",
  },
];

const nl = (s: string) =>
  s.split("\n").map((l, i, a) => (
    <span key={i}>
      {l}
      {i < a.length - 1 && <br />}
    </span>
  ));

export default function ProgrammeSlider() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => setIndex(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = Math.max(0, Math.min(slides.length - 1, i));
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div className="slider" role="region" aria-roledescription="carousel" aria-label="Programmes">
      <div
        className="slider-track"
        ref={track}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(index + 1);
          if (e.key === "ArrowLeft") go(index - 1);
        }}
      >
        {slides.map((s, i) => (
          <article
            key={s.kicker}
            className="slide"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
          >
            <div className="slide-left">
              <p className="eyebrow">{s.kicker}</p>
              <h2 className="slide-title">{nl(s.title)}</h2>
              <div className="slide-big">
                <strong>{s.big}</strong>
                <span>{nl(s.bigNote)}</span>
              </div>
            </div>

            <div className={`slide-card tone-card-${s.tone}`}>
              <p className="slide-card-name">{s.card}</p>
              <p className="slide-card-metric">{s.metric}</p>
              <p className="slide-card-value">{s.value}</p>
              <ul className="slide-tags">
                {s.tags.map((t, k) => (
                  <li key={t} data-first={k === 0}>
                    {t}
                  </li>
                ))}
              </ul>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.img} alt="" />
            </div>

            <ul className="slide-points">
              {s.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="slider-controls">
        <div className="dots">
          {slides.map((s, i) => (
            <button
              key={s.kicker}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <div className="arrows">
          <button aria-label="Previous programme" onClick={() => go(index - 1)} disabled={index === 0}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
              <path d="M12 4L6 10L12 16" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>
          </button>
          <button aria-label="Next programme" onClick={() => go(index + 1)} disabled={index === slides.length - 1}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
              <path d="M8 4L14 10L8 16" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
