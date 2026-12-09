import Reveal from "./Reveal";

export default function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <Reveal className="about-text">
          <p className="eyebrow">About</p>
          <h2 id="about-title" className="display">
            YOGEEK SHIKSHA
            <br />
            FOUNDATION
          </h2>
          <p className="lead">
            We&rsquo;re a registered non-profit based in New Delhi. At our centres, children get school, a daily meal
            and regular health checks in one place, at no cost to their families.
          </p>
          <div className="about-where">
            <span>Where we work</span>
            <strong>Three centres: [Centre 1], [Centre 2] and [Centre 3].</strong>
          </div>
          <a className="btn btn-ink" href="#voices">
            See our centres →
          </a>
        </Reveal>

        <Reveal className="mosaic" delay={0.08}>
          {/* eslint-disable @next/next/no-img-element */}
          <img className="m1" src="/images/photo-1.jpg" alt="Children standing together outside a centre" />
          <img className="m2" src="/images/photo-2.jpg" alt="Two young children laughing on a gravel path" />
          <img className="m3" src="/images/photo-3.jpg" alt="Two children building with wood in front of a monument" />
          <a className="m4" href="#voices">
            + More
            <br />
            in the gallery
          </a>
        </Reveal>
      </div>
    </section>
  );
}
