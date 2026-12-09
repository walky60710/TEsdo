import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { PageHeader, Rows, SectionHead } from "@/components/ui";

export const metadata: Metadata = { title: "About · Yogeek Shiksha Foundation" };

const team = [
  { role: "Founder and director", src: "/images/photo-4.jpg" },
  { role: "Head of programmes", src: "/images/photo-1.jpg" },
  { role: "Health lead", src: "/images/photo-2.jpg" },
  { role: "Finance", src: "/images/photo-3.jpg" },
];

const points = [
  {
    n: "01",
    title: "85% GOES\nSTRAIGHT TO CHILDREN",
    body: "Of every rupee, 85 paise pays for classes, meals, uniforms and health checks.",
  },
  {
    n: "02",
    title: "3 NEEDS,\nMET IN ONE PLACE",
    body: "School, food and healthcare at the same centre, so a child never has to choose between them.",
  },
  {
    n: "03",
    title: "4 STEPS,\nFROM FIRST VISIT TO HANDOVER",
    body: "Identify, enrol, deliver and sustain: the path every child follows with us.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        title={
          <>
            WE RUN 3 FREE CENTRES
            <br />
            FOR CHILDREN
          </>
        }
        lead="At each centre, a child gets classes, a hot meal and regular health check-ups. Families pay nothing."
        facts={[
          { value: "3", label: "Centres" },
          { value: "₹0", label: "Cost to families" },
          { value: "80G", label: "Tax receipt for every donation" },
          { value: "Section 8", label: "Registered non-profit" },
        ]}
      />

      <section className="wrap figure">
        <Reveal>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hero.jpg" alt="Children at one of our centres" />
          <p className="caption">At [centre name], 2025</p>
        </Reveal>
      </section>

      <section className="section">
        <div className="wrap ourstory">
          <Reveal>
            <h2 className="display">OUR STORY</h2>
          </Reveal>
          <Reveal className="ourstory-text" delay={0.06}>
            <p>
              We started in New Delhi in [year]. Many children near us were missing school to work, or skipping meals.
            </p>
            <p>So we opened a centre where school, food and a doctor are in one place. Today there are three.</p>
          </Reveal>
        </div>
      </section>

      <section className="poster" aria-labelledby="poster-title">
        <div className="poster-inner">
          <div className="poster-meta" aria-hidden>
            <span>
              STATS &amp; FACTS
              <br />
              WHERE IT COUNTS
            </span>
            <span>
              WHAT WE
              <br />
              PROMISE
            </span>
            <span>
              HOW IT
              <br />
              ADDS UP
            </span>
            <span>
              YOGEEK SHIKSHA
              <br />
              FOUNDATION
            </span>
          </div>
          <div className="poster-body">
            <div className="poster-left">
              <h2 id="poster-title" className="poster-title">
                THE NUMBERS
                <br />
                BEHIND IT
              </h2>
              <p className="poster-why">
                WHY:
                <br />
                THREE NUMBERS SHOW HOW YOUR SUPPORT TURNS INTO CARE: WHERE THE MONEY GOES, WHAT EACH CHILD RECEIVES AND
                HOW WE MAKE SURE IT LASTS.
              </p>
            </div>
            <ol className="poster-points">
              {points.map((p, i) => (
                <li key={p.n}>
                  <Reveal delay={i * 0.08}>
                    <span className="poster-n">{p.n}</span>
                    <h3>{p.title}</h3>
                    <p>{p.body}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
          <div className="poster-meta" aria-hidden>
            <span>© 2026 YOGEEK SHIKSHA FOUNDATION</span>
            <span>01 — 03</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead title="WHO RUNS IT" note="Full board and staff list is in the annual report." />
          <div className="team">
            {team.map((t, i) => (
              <Reveal key={t.role} className="person" delay={i * 0.06}>
                <div className="person-photo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.src} alt="" />
                </div>
                <strong>[Full name]</strong>
                <span>{t.role}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section band" id="accountability">
        <div className="wrap">
          <SectionHead
            title={
              <>
                HOW WE STAY
                <br />
                ACCOUNTABLE
              </>
            }
            action={
              <a className="btn btn-outline" href="#">
                View reports and certificates
              </a>
            }
          />
          <Rows
            rows={[
              {
                label: "Audited every year",
                value: "An independent auditor checks our accounts. The audit is published on the Reports page.",
              },
              { label: "Board of trustees", value: "[3] trustees approve the budget every year." },
              { label: "Registered", value: "Section 8 company, 80G, 12A and CSR-1." },
              { label: "Child safety", value: "Everyone who works with children passes a background check first." },
            ]}
          />
        </div>
      </section>
    </main>
  );
}
