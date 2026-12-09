import Reveal from "./Reveal";

const strip = [
  { src: "/images/photo-4.jpg", size: "xs" },
  { src: "/images/hero.jpg", size: "s" },
  { src: "/images/photo-1.jpg", size: "m" },
  { src: "/images/photo-2.jpg", size: "focus" },
  { src: "/images/photo-3.jpg", size: "m" },
  { src: "/images/photo-4.jpg", size: "s" },
  { src: "/images/hero.jpg", size: "xs" },
];

export default function Voices() {
  return (
    <section className="voices" id="voices" aria-labelledby="voices-title">
      <div className="wrap voices-inner">
        <Reveal>
          <h2 id="voices-title" className="display center">
            ACROSS INDIA,
            <br />
            CHILDREN ARE SHOWING UP
          </h2>
        </Reveal>

        <Reveal className="voices-strip" delay={0.06}>
          {strip.map((s, i) => (
            <div key={i} className={`voice voice-${s.size}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt="" />
              {s.size === "focus" && (
                <span className="voice-play" aria-hidden>
                  <svg width="14" height="16" viewBox="0 0 14 16">
                    <path d="M1 1.5V14.5L13 8L1 1.5Z" fill="currentColor" />
                  </svg>
                </span>
              )}
            </div>
          ))}
        </Reveal>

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
    </section>
  );
}
