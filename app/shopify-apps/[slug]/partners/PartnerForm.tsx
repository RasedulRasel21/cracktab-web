"use client";

import Link from "next/link";
import { useFormSubmit } from "../../../components/useFormSubmit";
import { PARTNER_TERMS_PATH } from "../../../lib/partnerProgram";
import { requestInvitation, type PartnerState } from "./actions";

const initial: PartnerState = { status: "idle", message: "" };

const fieldClass =
  "w-full rounded-lg border border-line bg-surface px-4 py-3 text-sm text-white transition-colors focus:border-accent focus:outline-none disabled:opacity-60";
const labelClass = "mb-2 block text-xs font-medium uppercase tracking-wide text-muted";

const FIELDS = [
  { name: "name", label: "Name", type: "text", autoComplete: "name", max: 120, required: true },
  { name: "email", label: "Email", type: "email", autoComplete: "email", max: 200, required: true },
  { name: "company", label: "Company", type: "text", autoComplete: "organization", max: 160, required: true },
  { name: "site", label: "Website (optional)", type: "text", autoComplete: "url", max: 200, required: false },
  { name: "country", label: "Country", type: "text", autoComplete: "country-name", max: 80, required: true },
];

export default function PartnerForm() {
  // Not <form action>: see useFormSubmit for why.
  const [state, onSubmit, pending] = useFormSubmit(requestInvitation, initial);

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-2xl border border-accent/40 bg-accent/5 p-8 text-center">
        <p className="font-display text-xl font-semibold text-white">Request sent</p>
        <p className="mt-2 text-sm text-muted">{state.message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-line bg-surface/40 p-5 sm:p-6">
      <input type="text" name="fax" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {FIELDS.map((field) => (
          <div key={field.name}>
            <label htmlFor={`partner-${field.name}`} className={labelClass}>
              {field.label}
            </label>
            <input
              id={`partner-${field.name}`}
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              maxLength={field.max}
              required={field.required}
              disabled={pending}
              className={fieldClass}
            />
          </div>
        ))}
        <div className="sm:col-span-2">
          <label htmlFor="partner-audience" className={labelClass}>
            Who do you work with?
          </label>
          <textarea
            id="partner-audience"
            name="audience"
            rows={4}
            maxLength={2000}
            required
            disabled={pending}
            className={fieldClass}
          />
        </div>
      </div>

      <label className="mt-4 flex items-start gap-3 text-sm text-muted">
        <input type="checkbox" name="terms" value="yes" required disabled={pending} className="mt-1 accent-accent" />
        <span>
          I accept the{" "}
          <Link href={PARTNER_TERMS_PATH} target="_blank" className="text-white underline hover:text-accent">
            partner terms
          </Link>
          .
        </span>
      </label>

      {state.status === "error" && (
        <p
          role="alert"
          className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
        >
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-foreground px-8 font-display text-sm font-semibold uppercase tracking-wide text-background transition-colors hover:bg-foreground-strong disabled:cursor-not-allowed disabled:opacity-70"
      >
        {pending ? "Sending…" : "Request an invitation"}
      </button>
    </form>
  );
}
