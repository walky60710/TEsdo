"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type Story = { title: string; tag: string; tone: string; img: string; dek?: string };

const stories: Story[] = [
  {
    title: "A mother on her daughter's first year back in school",
    dek: "She stopped school at seven. A year at the centre later, she reads on her own.",
    tag: "Parents",
    tone: "signal",
    img: "/images/photo-1.jpg",
  },
  { title: "What I learned teaching class 3", tag: "Teachers", tone: "peach", img: "/images/photo-3.jpg" },
  { title: "My weekends at the centre", tag: "Volunteers", tone: "ink", img: "/images/photo-4.jpg" },
  { title: "Why we stopped skipping breakfast", tag: "Parents", tone: "kraft", img: "/images/photo-2.jpg" },
  { title: "My first check-up", tag: "Children", tone: "signal", img: "/images/hero.jpg" },
];

const filters = ["All", "Parents", "Teachers", "Volunteers", "Children"];

export default function StoryGrid() {
  const [filter, setFilter] = useState("All");
  const shown = stories.filter((s) => filter === "All" || s.tag === filter);
  const count = (f: string) => (f === "All" ? stories.length : stories.filter((s) => s.tag === f).length);

  return (
    <>
      <section className="filters" aria-label="Filter stories">
        <div className="wrap filters-inner">
          <div className="chips" role="group" aria-label="Story type">
            {filters.map((f) => (
              <button key={f} className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {f}
                <span>{count(f)}</span>
              </button>
            ))}
          </div>
          <p className="muted" aria-live="polite">
            {shown.length} {shown.length === 1 ? "story" : "stories"} · newest first
          </p>
        </div>
      </section>

      <section className="stories">
        <div className="wrap">
          <motion.div layout className="poster-grid">
            <AnimatePresence initial={false} mode="popLayout">
              {shown.map((s) => {
                const large = Boolean(s.dek) && filter === "All";
                return (
                <motion.a
                  layout
                  key={s.title}
                  href="#"
                  className={`story ${large ? "story-large" : ""}`}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                >
                  <div className="story-photo">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.img} alt="" />
                  </div>
                  <div className={`story-panel tone-card-${s.tone}`}>
                    <h2>{s.title}</h2>
                    {large && <p className="story-dek">{s.dek}</p>}
                    <p className="story-tag">• {s.tag}</p>
                    <div className="story-rule" aria-hidden />
                    <div className="story-meta">
                      <span>Story · 4 min read</span>
                      <span>[Month year]</span>
                    </div>
                    {large && <p className="story-centre">[Centre name]</p>}
                  </div>
                </motion.a>
                );
              })}
            </AnimatePresence>
          </motion.div>
          <div className="stories-more">
            <button className="btn btn-more" disabled title="More stories will appear here as they're published">
              Show more stories
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
