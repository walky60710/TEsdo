import type { Metadata } from "next";
import MailForm from "@/components/MailForm";
import { Field, PageHeader, Rows } from "@/components/ui";

export const metadata: Metadata = { title: "Contact · Yogeek Shiksha Foundation" };

export default function ContactPage() {
  return (
    <main>
      <PageHeader title="CONTACT US" lead="We reply within 2 working days." />
      <section className="section-tight">
        <div className="wrap split">
          <Rows
            labelWidth={140}
            rows={[
              { label: "Email", value: <a href="mailto:support@yogeek.live">support@yogeek.live</a> },
              { label: "Phone", value: <a href="tel:+917827982002">+91 78279 82002</a> },
              { label: "WhatsApp", value: <a href="https://wa.me/917827982002">+91 78279 82002</a> },
              { label: "Hours", value: "Mon–Sat, 10 am – 6 pm" },
              { label: "Office", value: "[Street address], New Delhi [PIN]" },
            ]}
          />
          <MailForm subject="Message from the website" submitLabel="Send message">
            <div className="form-row">
              <Field label="Full name" name="full-name" placeholder="Your name" required autoComplete="name" />
              <Field label="Email" name="email" type="email" placeholder="test1@email.com" required autoComplete="email" />
            </div>
            <Field
              label="Topic"
              name="topic"
              placeholder="Choose a topic"
              required
              options={["Donations and receipts", "Volunteering", "Company CSR", "Press", "Something else"]}
            />
            <Field label="Message" name="message" placeholder="How can we help?" required multiline />
          </MailForm>
        </div>
      </section>
    </main>
  );
}
