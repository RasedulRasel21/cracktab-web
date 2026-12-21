"use client";

import { useState } from "react";
import BookCallButton from "../components/BookCallButton";
import { plans, type Billing, type PlanFeature } from "./content";

/**
 * Monthly / quarterly toggle and the three plan cards. A client island only
 * for the toggle: it renders with monthly prices on the server, so every
 * price is in the HTML before any JavaScript runs.
 */
export default function PlanCards() {
  const [billing, setBilling] = useState<Billing>("monthly");

  return (
    <>
      <div className="mb-10 mt-2 flex justify-center">
        <div role="group" aria-label="Billing period" className="inline-flex rounded-full border border-line bg-surface p-1.5">
          {(["monthly", "quarterly"] as const).map((b) => (
            <button
              key={b}
              type="button"
              aria-pressed={billing === b}
              onClick={() => setBilling(b)}
              className={`inline-flex items-center rounded-full px-5 py-2.5 font-display text-[0.95rem] font-semibold transition-colors ${
                billing === b ? "bg-[#141413] text-[#fffdf8]" : "text-muted hover:text-foreground"
              }`}
            >
              {b === "monthly" ? "Monthly" : "Quarterly"}
              {b === "quarterly" && (
                <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-xs font-bold text-accent-ink">Save 10%</span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-[32.5rem] grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3 lg:gap-5">
        {plans.map((plan) => {
          const dark = plan.popular;
          const sub = dark ? "text-white/60" : "text-muted";
          return (
            <article
              key={plan.id}
              className={`relative flex flex-col rounded-3xl border p-7 sm:p-8 ${
                dark
                  ? "on-dark border-[#141413] bg-[#141413] text-white shadow-[0_30px_60px_-30px_rgba(20,20,19,0.55)]"
                  : "border-line bg-surface text-foreground"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-7 rounded-full bg-accent px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-accent-ink sm:left-8">
                  Most popular
                </span>
              )}
              <h3 className={`font-display text-[1.6rem] font-bold tracking-tight ${dark ? "text-white" : ""}`}>{plan.name}</h3>
              <p className={`mt-1.5 text-base leading-relaxed lg:min-h-[3.3rem] ${sub}`}>{plan.for}</p>

              <div className="mb-1 mt-6 flex items-baseline gap-1.5">
                <span className="font-display text-[3.4rem] font-bold leading-none tracking-[-0.04em]">${plan.price[billing]}</span>
                <span className={`font-medium ${sub}`}>/ month</span>
              </div>
              <p className={`min-h-[1.4rem] text-[0.95rem] ${sub}`}>{plan.note[billing]}</p>

              <div className={`my-5 rounded-2xl px-4 py-3.5 text-[0.95rem] font-semibold ${dark ? "bg-white/[0.08]" : "bg-[var(--cream-2)]"}`}>
                {plan.fit}
                <small className={`block text-sm font-medium ${sub}`}>{plan.fitSub}</small>
              </div>

              {plan.everything && (
                <p className={`mb-3 text-sm font-bold uppercase tracking-[0.04em] ${dark ? "text-accent" : "text-[var(--olive)]"}`}>
                  {plan.everything}
                </p>
              )}
              <ul className="mb-7 mt-1 grid flex-1 content-start gap-3">
                {plan.features.map((f) => (
                  <li key={featureKey(f)} className="grid grid-cols-[1.375rem_1fr] gap-2.5 text-[0.97rem] leading-snug">
                    <span
                      aria-hidden="true"
                      className={`mt-px grid h-5 w-5 place-items-center rounded-full text-xs font-bold ${
                        dark ? "bg-accent text-accent-ink" : "bg-accent/35 text-[var(--olive)]"
                      }`}
                    >
                      ✓
                    </span>
                    <span>
                      <FeatureText f={f} />
                    </span>
                  </li>
                ))}
              </ul>

              <BookCallButton
                className={`inline-flex h-13 w-full items-center justify-center rounded-full px-6 font-display text-sm font-semibold uppercase tracking-wide transition-colors ${
                  dark
                    ? "bg-accent text-accent-ink hover:bg-accent-strong"
                    : plan.id === "premium"
                      ? "bg-[#141413] text-[#fffdf8] hover:bg-black"
                      : "border border-line bg-surface text-foreground hover:border-foreground"
                }`}
              >
                {plan.cta}
              </BookCallButton>
            </article>
          );
        })}
      </div>
    </>
  );
}

function featureKey(f: PlanFeature) {
  return `${f.strong ?? ""}${f.text}${f.strongAfter ?? ""}${f.tail ?? ""}`;
}

function FeatureText({ f }: { f: PlanFeature }) {
  return (
    <>
      {f.strong && <b className="font-bold">{f.strong}</b>}
      {f.text}
      {f.strongAfter && <b className="font-bold">{f.strongAfter}</b>}
      {f.tail}
    </>
  );
}
