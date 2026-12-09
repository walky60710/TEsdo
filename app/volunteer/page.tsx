import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import MailForm from "@/components/MailForm";
import { Field, SectionHead } from "@/components/ui";

export const metadata: Metadata = { title: "Volunteer · Yogeek Shiksha Foundation" };

const stats = [
  { k: "Time", v: "4 HRS A WEEK" },
  { k: "Commitment", v: "3 MONTHS" },
  { k: "Background check", v: "PAID BY US" },
  { k: "We reply", v: "IN 5 DAYS" },
];

const roles = [
  {
    title: "Teach a class",
    body: "Reading, maths or English for a small group.",
    meta: "Weekends · At a centre",
    img: "/images/photo-3.jpg",
  },
  {
    title: "Help at check-ups",
    body: "Assist the doctor and keep records.",
    meta: "Every [3] months · At a centre",
    img: "/images/photo-4.jpg",
  },
  {
    title: "Support us online",
    body: "Design, accounts, writing or fundraising.",
    meta: "Flexible · Remote",
    img: "/images/photo-2.jpg",
  },
];

const steps = [
  { t: "Apply", b: "5-minute form below." },
  { t: "Call", b: "We call you within 5 working days." },
  { t: "Check", b: "A background check, paid by us." },
  { t: "Start", b: "Your first month is with a mentor." },
];

export default function VolunteerPage() {
  return (
    <main>
      <section className="vhero">
        {/* Video slot: replace the image with <video autoPlay muted loop playsInline poster=...> when footage is ready */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="vhero-media" src="/images/photo-1.jpg" alt="" />
        <div className="vhero-shade" aria-hidden />
        <div className="vhero-inner wrap">
          <Reveal className="vhero-top">
            <h1 className="vhero-title">VOLUNTEER WITH US</h1>
            <p className="vhero-lead">
              Teach, help at check-ups, or support us online.
              <br />
              No teaching experience needed.
            </p>
            <div className="hero-actions">
              <a className="btn btn-signal btn-dark-text" href="#apply">
                Apply now
              </a>
              <a className="btn btn-ghost-light" href="#roles">
                See the roles
              </a>
            </div>
          </Reveal>
          <Reveal className="vhero-stats" delay={0.1}>
            {stats.map((s) => (
              <p key={s.k}>
                <em>{s.k} →</em>
                <strong>{s.v}</strong>
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section" id="roles">
        <div className="wrap">
          <SectionHead title="PICK A ROLE" />
          <div className="roles">
            {roles.map((r, i) => (
              <Reveal key={r.title} className="role" delay={i * 0.06}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.img} alt="" />
                <div className="role-body">
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                  <span>{r.meta}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="wrap">
          <SectionHead title="HOW TO START" note="Most volunteers start within 3 weeks." />
          <ol className="vsteps">
            {steps.map((s, i) => (
              <li key={s.t}>
                <Reveal delay={i * 0.06}>
                  <span className="vstep-n">{i + 1}</span>
                  <strong>{s.t}</strong>
                  <p>{s.b}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="apply">
        <div className="wrap split">
          <Reveal className="split-intro">
            <h2 className="display">APPLY</h2>
            <p className="sh-note">Takes about 5 minutes.</p>
          </Reveal>
          <MailForm subject="Volunteer application" submitLabel="Send application">
            <div className="form-row">
              <Field label="Full name" name="full-name" placeholder="Your name" required autoComplete="name" />
              <Field label="Email" name="email" type="email" placeholder="test1@email.com" required autoComplete="email" />
            </div>
            <div className="form-row">
              <Field label="Phone" name="phone" type="tel" placeholder="+91" autoComplete="tel" />
              <Field label="City" name="city" placeholder="e.g. New Delhi" />
            </div>
            <div className="form-row">
              <Field
                label="Role"
                name="role"
                placeholder="Choose a role"
                required
                options={["Teach a class", "Help at check-ups", "Support us online"]}
              />
              <Field label="Hours a week" name="hours" placeholder="Choose" options={["2–4", "4–8", "8+"]} />
            </div>
            <Field label="Why do you want to volunteer? (optional)" name="why" placeholder="A few lines is enough" multiline />
            <label className="check">
              <input type="checkbox" name="background-check" value="agreed" required />
              <span>I agree to a background check</span>
            </label>
          </MailForm>
        </div>
      </section>
    </main>
  );
}
