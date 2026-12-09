"use client";

import { useState } from "react";

/** No backend yet: on submit, opens the visitor's email app with the form filled in,
 *  addressed to support@yogeek.live. Swap for a real endpoint later. */
export default function MailForm({
  subject,
  submitLabel,
  children,
}: {
  subject: string;
  submitLabel: string;
  children: React.ReactNode;
}) {
  const [sent, setSent] = useState(false);
  return (
    <form
      className="form"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const body = [...data.entries()]
          .map(([k, v]) => `${k.replace(/-/g, " ")}: ${v}`)
          .join("\n");
        window.location.href = `mailto:support@yogeek.live?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setSent(true);
      }}
    >
      {children}
      <button type="submit" className="btn btn-signal">
        {submitLabel}
      </button>
      {sent && (
        <p className="form-note" role="status">
          Your email app should open with this filled in. Press send there to reach us.
        </p>
      )}
    </form>
  );
}
