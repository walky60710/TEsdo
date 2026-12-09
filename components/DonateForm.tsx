"use client";

import { useState } from "react";
import { Field } from "./ui";

const presets = [500, 1000, 2500];
const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export default function DonateForm() {
  const [monthly, setMonthly] = useState(true);
  const [amount, setAmount] = useState<number>(1000);
  const [other, setOther] = useState(false);
  const [note, setNote] = useState(false);

  const a = amount > 0 ? amount : 0;
  const split = (pct: number) => inr(Math.round((a * pct) / 100));
  const per = monthly ? " a month" : "";

  return (
    <form
      className="donate-card"
      onSubmit={(e) => {
        e.preventDefault();
        setNote(true);
      }}
    >
      <div className="seg" role="radiogroup" aria-label="How often">
        <button type="button" role="radio" aria-checked={monthly} onClick={() => setMonthly(true)}>
          Monthly
        </button>
        <button type="button" role="radio" aria-checked={!monthly} onClick={() => setMonthly(false)}>
          One time
        </button>
      </div>

      <div className="amounts" role="radiogroup" aria-label="Amount">
        {presets.map((p) => (
          <button
            key={p}
            type="button"
            role="radio"
            aria-checked={!other && amount === p}
            onClick={() => {
              setOther(false);
              setAmount(p);
            }}
          >
            {inr(p)}
          </button>
        ))}
        <button type="button" role="radio" aria-checked={other} onClick={() => setOther(true)}>
          Other
        </button>
      </div>

      {other && (
        <label className="field" htmlFor="f-amount">
          <span className="field-label">Amount in ₹</span>
          <input
            id="f-amount"
            type="number"
            min={100}
            step={100}
            inputMode="numeric"
            placeholder="e.g. 1500"
            onChange={(e) => setAmount(Number(e.target.value))}
            autoFocus
          />
        </label>
      )}

      <p className="impact" aria-live="polite">
        {inr(a)}
        {per}: {split(85)} to classes, meals and check-ups, {split(10)} to reaching new families, {split(5)} to admin.
      </p>

      <div className="form-row">
        <Field label="Full name" name="full-name" placeholder="Your name" required autoComplete="name" />
        <Field label="Email" name="email" type="email" placeholder="test1@email.com" required autoComplete="email" />
      </div>
      <Field label="PAN (optional)" name="pan" placeholder="ABCDE1234F" hint="Add it to get an 80G tax receipt." />

      <button type="submit" className="btn btn-signal btn-block" disabled={a < 100}>
        Donate {inr(a)}
        {per}
      </button>
      <p className="muted small">Payments by Stripe. Cancel monthly giving any time.</p>
      {note && (
        <p className="form-note" role="status">
          Online payments aren&rsquo;t switched on yet. Until they are, please use the{" "}
          <a href="#other-ways">bank transfer details</a> below.
        </p>
      )}
    </form>
  );
}
