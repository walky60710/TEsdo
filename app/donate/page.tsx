import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import DonateForm from "@/components/DonateForm";
import AddsUp from "@/components/AddsUp";
import { PageHeader, Rows, SectionHead } from "@/components/ui";

export const metadata: Metadata = { title: "Donate · Yogeek Shiksha Foundation" };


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

      <AddsUp />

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
