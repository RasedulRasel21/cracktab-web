"use client";

import { useState } from "react";

const lifts = [5, 10, 20];
const planCosts = [
  { name: "Starter", cost: 990 },
  { name: "Growth", cost: 1500 },
  { name: "Premium", cost: 2000 },
];

const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

/**
 * "Does it pay for itself?" estimate: extra sales = monthly sales × lift,
 * extra profit = extra sales × margin, compared with the plan's price.
 * Same maths as the approved mockup.
 */
export default function RoiCalculator() {
  const [revenue, setRevenue] = useState(100000);
  const [margin, setMargin] = useState(50);
  const [lift, setLift] = useState(10);
  const [cost, setCost] = useState(1500);

  const extra = revenue * (lift / 100);
  const profit = extra * (margin / 100);

  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-line lg:grid-cols-2">
      <div className="bg-surface p-6 sm:p-10">
        <div className="mb-6">
          <label htmlFor="roi-rev" className="mb-2.5 flex justify-between font-semibold text-foreground">
            Monthly sales <output htmlFor="roi-rev" className="font-bold">{usd(revenue)}</output>
          </label>
          <input
            id="roi-rev"
            type="range"
            min={20000}
            max={800000}
            step={5000}
            value={revenue}
            onChange={(e) => setRevenue(Number(e.target.value))}
            className="w-full accent-[var(--olive)]"
          />
        </div>
        <div className="mb-6">
          <label htmlFor="roi-mar" className="mb-2.5 flex justify-between font-semibold text-foreground">
            Gross margin <output htmlFor="roi-mar" className="font-bold">{margin}%</output>
          </label>
          <input
            id="roi-mar"
            type="range"
            min={20}
            max={80}
            step={5}
            value={margin}
            onChange={(e) => setMargin(Number(e.target.value))}
            className="w-full accent-[var(--olive)]"
          />
        </div>
        <Segment label="Conversion lift from CRO">
          {lifts.map((l) => (
            <SegButton key={l} pressed={lift === l} onClick={() => setLift(l)}>
              +{l}%
            </SegButton>
          ))}
        </Segment>
        <Segment label="Plan" last>
          {planCosts.map((p) => (
            <SegButton key={p.name} pressed={cost === p.cost} onClick={() => setCost(p.cost)}>
              {p.name}
            </SegButton>
          ))}
        </Segment>
      </div>

      <div aria-live="polite" className="on-dark flex flex-col justify-center bg-[#141413] p-6 text-white sm:p-10">
        <span className="text-[0.8rem] font-bold uppercase tracking-[0.12em] text-white/60">Extra gross profit per month</span>
        <div className="mb-5 mt-1.5 font-display text-[clamp(2.4rem,5vw,3.6rem)] font-bold leading-[1.05] tracking-[-0.04em] text-accent">
          {usd(profit)}
        </div>
        <Row label="Extra sales per month" value={usd(extra)} />
        <Row label="Plan cost per month" value={usd(cost)} />
        <Row label="Return on the plan" value={`${(profit / cost).toFixed(1)}×`} />
        <p className="mt-4 text-sm leading-relaxed text-white/55">
          Assumes the same traffic and ad spend, and that a conversion lift raises sales by the same percentage. Lifts
          vary by store; some months bring no winner.
        </p>
      </div>
    </div>
  );
}

function Segment({ label, last, children }: { label: string; last?: boolean; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label} className={last ? "" : "mb-6"}>
      <p className="mb-2.5 font-semibold text-foreground">{label}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function SegButton({ pressed, onClick, children }: { pressed: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`rounded-full border px-4 py-2 font-semibold transition-colors ${
        pressed ? "border-[#141413] bg-[#141413] text-[#fffdf8]" : "border-line bg-background text-foreground hover:border-foreground"
      }`}
    >
      {children}
    </button>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-t border-white/10 py-3 text-[0.95rem] text-white">
      <span>{label}</span>
      <b>{value}</b>
    </div>
  );
}
