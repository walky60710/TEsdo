import Reveal from "./Reveal";

export function PageHeader({
  title,
  lead,
  facts,
}: {
  title: React.ReactNode;
  lead: string;
  facts?: { value: string; label: string }[];
}) {
  return (
    <section className="ph">
      <div className="wrap">
        <Reveal>
          <h1 className="ph-title">{title}</h1>
          <p className="ph-lead">{lead}</p>
        </Reveal>
        {facts && (
          <Reveal className="facts" delay={0.08}>
            {facts.map((f) => (
              <div key={f.label} className="fact">
                <strong>{f.value}</strong>
                <span>{f.label}</span>
              </div>
            ))}
          </Reveal>
        )}
      </div>
    </section>
  );
}

export function SectionHead({ title, note, action }: { title: React.ReactNode; note?: string; action?: React.ReactNode }) {
  return (
    <Reveal className="sh">
      <h2 className="display">{title}</h2>
      {note && <p className="sh-note">{note}</p>}
      {action}
    </Reveal>
  );
}

export function Rows({ rows, labelWidth = 280 }: { rows: { label: string; value: React.ReactNode }[]; labelWidth?: number }) {
  return (
    <dl className="rows" style={{ "--lw": `${labelWidth}px` } as React.CSSProperties}>
      {rows.map((r) => (
        <div key={r.label} className="row">
          <dt>{r.label}</dt>
          <dd>{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
  options,
  multiline,
  hint,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  options?: string[];
  multiline?: boolean;
  hint?: string;
  autoComplete?: string;
}) {
  const id = `f-${name}`;
  return (
    <label className="field" htmlFor={id}>
      <span className="field-label">{label}</span>
      {options ? (
        <span className="select">
          <select id={id} name={name} required={required} defaultValue="">
            <option value="" disabled>
              {placeholder}
            </option>
            {options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </span>
      ) : multiline ? (
        <textarea id={id} name={name} placeholder={placeholder} required={required} rows={4} />
      ) : (
        <input id={id} name={name} type={type} placeholder={placeholder} required={required} autoComplete={autoComplete} />
      )}
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  );
}
