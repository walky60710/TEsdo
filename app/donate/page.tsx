import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import DonateForm from "@/components/DonateForm";
import { PageHeader, Rows, SectionHead } from "@/components/ui";

export const metadata: Metadata = { title: "Donate · Yogeek Shiksha Foundation" };

const adds = [
  { n: "01.", v: "₹850", t: "Meals, classes and health checks", img: "/images/photo-2.jpg", tall: true },
  { n: "02.", v: "₹100", t: "Reaching new families and schools", img: "/images/photo-1.jpg" },
  { n: "03.", v: "₹50", t: "Admin and the reports you can read", img: "/images/photo-3.jpg", tall: true },
  { n: "04.", v: "1 centre", t: "School, food and care under one roof", img: "/images/hero.jpg" },
  { n: "05.", v: "4 steps", t: "Find, enrol, teach, hand over", img: "/images/photo-4.jpg", tall: true },
];

export default function DonatePage() {
  return (
    <main>
      <PageHeader
        title="DONATE"
        lead="₹850 of every ₹1,000 pays for a child's classes, meals and check-ups. Every donation gets an 80G tax receipt."
        facts={[
          { value: "85%", label: "Goes to children" },
          { value: "80G", label: "Tax receipt in 48 hours" },
          { value: "Stripe", label: "Secure card and UPI payments" },
        ]}
      />

      <section className="section-tight">
        <div className="wrap donate">
          <DonateForm />
          <Reveal className="after" delay={0.08}>
            <h2>After you donate</h2>
            <div>
              <strong>Within 48 hours</strong>
              <p>Your 80G receipt arrives by email.</p>
            </div>
            <div>
              <strong>Every year</strong>
              <p>You get our audited accounts.</p>
            </div>
            <div>
              <strong>Any time</strong>
              <p>Stop or change a monthly gift from that email.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section band adds" aria-labelledby="adds-title">
        <div className="wrap">
          <div className="adds-track" aria-hidden>
            <span>01.</span>
            <i />
            <span>05.</span>
          </div>
          <div className="adds-items">
            {adds.map((a, i) => (
              <Reveal key={a.n} className={`add ${a.tall ? "add-tall" : ""}`} delay={i * 0.06}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={a.img} alt="" />
                <div className="add-label">
                  <span className="add-n">{a.n}</span>
                  <p>
                    <strong>{a.v}</strong>
                    <span>{a.t}</span>
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="adds-foot">
            <p>From every ₹1,000 you give</p>
            <h2 id="adds-title">Adds up</h2>
          </div>
        </div>
      </section>

      <section className="section" id="other-ways">
        <div className="wrap">
          <SectionHead title="OTHER WAYS TO GIVE" />
          <Rows
            rows={[
              { label: "Bank transfer", value: "A/c [number] · IFSC [code] · Yogeek Shiksha Foundation" },
              {
                label: "Company CSR",
                value: (
                  <>
                    We&rsquo;re CSR-1 registered. Email <a href="mailto:support@yogeek.live">support@yogeek.live</a>
                  </>
                ),
              },
              {
                label: "Books, tablets, uniforms",
                value: (
                  <>
                    <a href="mailto:support@yogeek.live?subject=Giving%20items">Email us</a> what you&rsquo;d like to
                    give
                  </>
                ),
              },
            ]}
          />
        </div>
      </section>
    </main>
  );
}
