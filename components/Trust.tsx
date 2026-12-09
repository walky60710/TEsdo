import Reveal from "./Reveal";

const proofs = [
  { title: "Section 8 company", note: "Reg. no. [registration number]" },
  { title: "80G approved", note: "Your gift is tax-deductible" },
  { title: "12A registered", note: "Income-tax exempt" },
  { title: "CSR-1 registered", note: "Eligible for company CSR" },
  { title: "Audited by [firm]", note: "Every year, FY 2024–25" },
];

export default function Trust() {
  return (
    <section className="trust" aria-labelledby="trust-label">
      <div className="wrap">
        <p id="trust-label" className="eyebrow">
          Registered, approved and audited
        </p>
        <Reveal className="trust-row">
          {proofs.map((p) => (
            <div key={p.title} className="trust-item">
              <strong>{p.title}</strong>
              <span>{p.note}</span>
            </div>
          ))}
          <div className="trust-item">
            <strong>Annual report 2024–25</strong>
            <a href="#" className="trust-link">
              Download PDF ↓
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
