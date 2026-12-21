import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import PageHeader from "../components/PageHeader";
import BookCallButton from "../components/BookCallButton";
import Accordion from "../components/Accordion";
import JsonLd from "../components/JsonLd";
import { faqSchema } from "../lib/schema";
import PlanCards from "./PlanCards";
import RoiCalculator from "./RoiCalculator";
import {
  auditSteps,
  compareGroups,
  comparison,
  first90Days,
  notIncluded,
  plans,
  pricingFaq,
  proofStats,
  type Cell,
} from "./content";

export const metadata: Metadata = {
  title: "Pricing · Shopify CRO Retainers",
  description:
    "Simple monthly Shopify CRO pricing. Starter $990, Growth $1,500, Premium $2,000 a month. Month to month, cancel any time. Research, design, development and A/B testing from one team.",
  alternates: { canonical: "/pricing" },
};

const darkBtn =
  "inline-flex h-13 items-center justify-center rounded-full bg-[#141413] px-8 font-display text-sm font-semibold uppercase tracking-wide text-[#fffdf8] transition-colors hover:bg-black";
const limeBtn =
  "inline-flex h-13 items-center justify-center rounded-full bg-accent px-8 font-display text-sm font-semibold uppercase tracking-wide text-accent-ink transition-colors hover:bg-accent-strong";

function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2 font-display text-xs font-bold uppercase leading-snug tracking-[0.18em] sm:text-sm ${
        dark ? "border-white/15 bg-white/5 text-white" : "border-line bg-surface text-foreground"
      }`}
    >
      <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-accent ring-1 ring-[#141413]/15" />
      {children}
    </span>
  );
}

function SectionHead({
  eyebrow,
  title,
  body,
  center = false,
}: {
  eyebrow: string;
  title: ReactNode;
  body?: string;
  center?: boolean;
}) {
  return (
    <div className={`mb-10 max-w-3xl sm:mb-12 ${center ? "mx-auto text-center" : ""}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-5 font-display text-[clamp(2rem,4.2vw,3.2rem)] font-bold leading-[1.06] tracking-tight text-foreground">
        {title}
      </h2>
      {body && <p className={`mt-4 text-lg leading-relaxed text-muted sm:text-xl ${center ? "mx-auto" : ""}`}>{body}</p>}
    </div>
  );
}

function Section({ id, className = "", children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-20 px-5 pb-20 sm:px-8 sm:pb-24 ${className}`}>
      <div className="mx-auto w-full max-w-300">{children}</div>
    </section>
  );
}

function CellValue({ value }: { value: Cell }) {
  if (value === true) return <span aria-label="Included">✓</span>;
  if (value === false) return <span aria-label="Not included">–</span>;
  return <>{value}</>;
}

function cellClass(value: Cell, i: number) {
  return [value === true ? "y" : value === false ? "n" : "", i === 1 ? "col-pop" : ""].filter(Boolean).join(" ") || undefined;
}

export default function PricingPage() {
  return (
    <>
      <JsonLd data={faqSchema(pricingFaq)} />

      {/* Hero */}
      <PageHeader
        center
        eyebrow="Pricing"
        title={
          <>
            One CRO team for your Shopify store, at <span className="text-accent">one clear monthly price</span>
          </>
        }
        subtitle="Research, design, Shopify development and testing, all from one team. Pick the plan that fits your traffic. No setup fee, no long contract, cancel any time."
        action={
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2.5 text-[0.95rem] font-semibold text-foreground">
            {["Month to month", "Shopify Partner", "173 stores built", "35+ returning clients"].map((c) => (
              <li key={c} className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="grid h-5 w-5 place-items-center rounded-full bg-accent text-xs font-bold text-accent-ink">
                  ✓
                </span>
                {c}
              </li>
            ))}
          </ul>
        }
      />

      {/* Plans */}
      <Section id="plans">
        <PlanCards />
        <p className="mx-auto mt-7 max-w-3xl text-center text-[0.95rem] text-muted">
          Prices in USD. Change plans or cancel with 30 days&apos; notice. Third-party app subscriptions (testing, heatmap or
          review tools) are billed to you directly by the app.
        </p>
      </Section>

      {/* One-time audit */}
      <Section>
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-line bg-surface lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-6 sm:p-12">
            <Eyebrow>Not ready for a monthly plan?</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(1.8rem,3.2vw,2.5rem)] font-bold leading-[1.08] tracking-tight text-foreground">
              Start with a one-time CRO Audit &amp; Roadmap
            </h2>
            <p className="mt-4 text-[1.08rem] leading-relaxed text-muted">
              See exactly how we work before you commit to anything. You get a written audit and a 90-day plan you can run
              with or without us.
            </p>
            <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-display text-[2.8rem] font-bold leading-none tracking-[-0.03em] text-foreground">$490</span>
              <span className="font-medium text-muted">one time · delivered in 7 days</span>
            </div>
            <p className="mt-3 font-semibold text-[var(--olive)]">
              Fully credited to your first month if you start any plan within 30 days.
            </p>
            <ol className="my-7 grid gap-3">
              {auditSteps.map((s, i) => (
                <li key={s} className="grid grid-cols-[2.125rem_1fr] items-start gap-3 text-foreground">
                  <span aria-hidden="true" className="grid h-7 place-items-center rounded-[10px] bg-[#141413] text-[0.8rem] font-bold text-[#fffdf8]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
            <Link href="/contact" className={darkBtn}>
              Order the audit
            </Link>
          </div>
          <div className="relative min-h-80 bg-[var(--cream-2)] lg:min-h-[26rem]">
            <div className="absolute inset-x-5 bottom-0 top-5 overflow-hidden rounded-t-2xl shadow-[0_20px_40px_-20px_rgba(20,20,19,0.4)] sm:inset-x-7 sm:top-7">
              <Image
                src="/pricing/tcb-pdp.jpg"
                alt="Product page for The Conscious Bar, a Cracktab client"
                fill
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover object-top"
              />
            </div>
            <span className="on-dark absolute bottom-4 left-8 z-10 rounded-full bg-[#141413]/85 px-3 py-1.5 text-[0.8rem] font-semibold text-white sm:left-11">
              The Conscious Bar · product page we work on
            </span>
          </div>
        </div>
      </Section>

      {/* Compare table */}
      <Section id="compare">
        <SectionHead
          center
          eyebrow="Compare plans"
          title="Exactly what you get, line by line"
          body={'No vague "custom solutions". Here is what each plan includes every month.'}
        />
        <div className="pricing-table-wrap overflow-x-auto rounded-3xl border border-line bg-surface text-foreground">
          <table className="pricing-table">
            <thead>
              <tr>
                <th>
                  <span className="sr-only">Feature</span>
                </th>
                {plans.map((p) => (
                  <th key={p.id} scope="col" className={p.popular ? "col-pop" : undefined}>
                    {p.name}
                    <small>${p.price.monthly}/mo</small>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compareGroups.flatMap((g) => [
                <tr key={g.group} className="grp">
                  <td colSpan={4}>{g.group}</td>
                </tr>,
                ...g.rows.map((r) => (
                  <tr key={r.feature}>
                    <td>
                      {r.feature}
                      {r.sub && <small>{r.sub}</small>}
                    </td>
                    {r.values.map((v, i) => (
                      <td key={plans[i].id} className={cellClass(v, i)}>
                        <CellValue value={v} />
                      </td>
                    ))}
                  </tr>
                )),
              ])}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Not included */}
      <Section>
        <SectionHead
          center
          eyebrow="No surprises"
          title="What's not included in any plan"
          body="We'd rather tell you now than on your first invoice."
        />
        <div className="mx-auto max-w-245 rounded-3xl border border-line bg-surface p-6 sm:p-9">
          <ul className="grid grid-cols-1 gap-x-9 gap-y-5 md:grid-cols-2">
            {notIncluded.map((x) => (
              <li key={x.title} className="grid grid-cols-[1.5rem_1fr] gap-2.5 text-foreground">
                <span aria-hidden="true" className="mt-0.5 grid h-5.5 w-5.5 place-items-center rounded-full bg-[#ff5f57]/15 text-[0.7rem] font-bold text-[#c0392b]">
                  ✕
                </span>
                <div>
                  <span className="font-semibold">{x.title}</span>
                  <span className="mt-0.5 block text-[0.95rem] leading-relaxed text-muted">{x.body}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* First 90 days */}
      <Section>
        <SectionHead
          eyebrow="What happens after you sign up"
          title="Your first 90 days"
          body="The same seven-step process on every plan. Only the speed and volume change."
        />
        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {first90Days.map((s, i) => {
            const last = i === first90Days.length - 1;
            return (
              <li
                key={s.title}
                className={`rounded-[1.25rem] border p-6 ${last ? "border-accent bg-accent text-accent-ink" : "border-line bg-surface text-foreground"}`}
              >
                <span
                  className={`mb-4 inline-block rounded-full px-2.5 py-1 text-xs font-bold uppercase tracking-[0.12em] ${
                    last ? "bg-[#0a0f00]/10" : "bg-[var(--cream-2)]"
                  }`}
                >
                  {s.when}
                </span>
                <h3 className="mb-2 font-display text-xl font-bold tracking-tight">{s.title}</h3>
                <p className={`text-[0.95rem] leading-relaxed ${last ? "text-[#0a0f00]/75" : "text-muted"}`}>{s.body}</p>
              </li>
            );
          })}
        </ol>
      </Section>

      {/* How we compare */}
      <Section>
        <SectionHead
          center
          eyebrow="How we compare"
          title={
            <>
              A whole team for <span className="text-accent">less than one hire</span>
            </>
          }
          body="Doing CRO properly takes a strategist, a designer, a Shopify developer and an analyst. Here are your three ways to get them."
        />
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {comparison.map((c) => (
            <div
              key={c.label}
              className={`flex flex-col rounded-3xl border p-6 sm:p-9 ${
                c.us ? "on-dark border-[#141413] bg-[#141413] text-white" : "border-line bg-surface text-foreground"
              }`}
            >
              <span className={`text-[0.8rem] font-bold uppercase tracking-[0.12em] ${c.us ? "text-accent" : "text-muted"}`}>{c.label}</span>
              <div className="mb-1 mt-3 font-display text-[2.1rem] font-bold leading-[1.1] tracking-[-0.03em]">{c.big}</div>
              <p className={`text-[0.95rem] ${c.us ? "text-white/70" : "text-muted"}`}>{c.body}</p>
              <ul className="mt-5 grid gap-2.5 text-[0.95rem]">
                {c.points.map((pt) => (
                  <li key={pt} className="relative pl-5.5">
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-[0.55rem] h-2 w-2 rounded-full ${c.us ? "bg-accent" : "bg-[#141413]/25"}`}
                    />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-5 text-center text-sm text-muted">
          Agency price range from published Shopify CRO agency pricing, December 2026.
        </p>
      </Section>

      {/* ROI */}
      <Section id="roi">
        <SectionHead
          eyebrow="Does it pay for itself?"
          title="Check the maths on your own numbers"
          body="Move the sliders to your store's numbers. It's a simple estimate, not a promise. The audit tells you what's realistic for your store."
        />
        <RoiCalculator />
      </Section>

      {/* Proof */}
      <Section>
        <SectionHead
          eyebrow="Proof, not promises"
          title="Brands on our monthly plans"
          body="Real numbers from Shopify Analytics, on stores we manage month to month."
        />
        <ul className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {proofStats.map((s, i) => (
            <li
              key={s.label}
              className={`flex min-h-[9.5rem] flex-col justify-between gap-4 rounded-[1.25rem] border p-5 sm:p-6 lg:aspect-[1.25] lg:min-h-0 ${
                i === 1 ? "border-accent bg-accent text-accent-ink" : "border-line bg-surface text-foreground"
              }`}
            >
              <b className="font-display text-[clamp(2.3rem,4.4vw,3.4rem)] font-bold leading-none tracking-[-0.04em]">{s.value}</b>
              <span className={`text-base font-semibold sm:text-lg ${i === 1 ? "text-[#0a0f00]/70" : "text-muted"}`}>{s.label}</span>
            </li>
          ))}
        </ul>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <CaseCard
            img="/pricing/tcb-drawer.jpg"
            alt="The Conscious Bar cart drawer"
            meta="The Conscious Bar · Shopify Plus · CRO & store management"
            nums={[
              ["4.82%", "Conversion rate, Oct 2026"],
              ["$86.15", "Average order, Oct 2026"],
              ["$2.11M", "Sales in October"],
            ]}
            quote={
              <blockquote className="border-l-[3px] border-accent pl-4 text-[1.05rem] text-foreground">
                &ldquo;They understood our brand from the first call. The store looks exactly how we imagined it.&rdquo;
                <cite className="mt-2 block text-sm not-italic text-muted">Founder, The Conscious Bar</cite>
              </blockquote>
            }
            source="Source: Shopify Analytics, October 2026."
          />
          <CaseCard
            img="/pricing/purishh-pdp.jpg"
            alt="Pürishh product page"
            meta="Pürishh · Supplements · Subscriptions & CRO"
            nums={[
              ["$835K", "Sales, last 12 months (+33%)"],
              ["10.9K", "Orders, last 12 months (+40%)"],
              ["51.6%", "Returning customer rate"],
            ]}
            quote={
              <p className="border-l-[3px] border-[var(--cream-2)] pl-4 text-[1.05rem] text-muted">
                Work centres on subscriptions, bundles and reorders: product landing pages, subscribe-and-save and conversion
                fixes on product pages and the cart.
              </p>
            }
            source="Source: Shopify Analytics, Nov 2025 – Oct 2026 vs the year before."
          />
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <SectionHead center eyebrow="Pricing FAQ" title="Questions before you pick a plan" />
        <div className="mx-auto max-w-215">
          <Accordion items={pricingFaq} />
        </div>
      </Section>

      {/* CTA */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="on-dark relative mx-auto w-full max-w-300 overflow-hidden rounded-[2rem] bg-[#141413] px-6 py-14 text-center text-white sm:px-12 sm:py-18">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-36 -top-64 h-130 w-130 rounded-full bg-[radial-gradient(circle,rgba(180,240,58,0.35),transparent_65%)]"
          />
          <div className="relative">
            <Eyebrow dark>Free CRO audit</Eyebrow>
            <h2 className="mx-auto mb-4 mt-5 max-w-3xl font-display text-[clamp(2rem,4.2vw,3.2rem)] font-bold leading-[1.06] tracking-tight text-white">
              Not sure which plan fits? Let&apos;s look at your store together
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-white/70">
              A free 30-minute call. We walk through your store with you, live, show you where it&apos;s losing sales, and
              tell you honestly which plan, if any, makes sense.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <BookCallButton className={limeBtn}>Book a free audit call</BookCallButton>
              <Link
                href="/contact?type=video-audit"
                className="inline-flex h-13 items-center justify-center rounded-full border border-white/25 px-8 font-display text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:border-white"
              >
                Get a 3-minute video audit
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2.5 text-[0.95rem] text-white/75">
              {["No obligation", "No pitch deck", "Month to month if you start"].map((x) => (
                <li key={x}>
                  <span aria-hidden="true" className="font-bold text-accent">
                    ✓{" "}
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

function CaseCard({
  img,
  alt,
  meta,
  nums,
  quote,
  source,
}: {
  img: string;
  alt: string;
  meta: string;
  nums: [string, string][];
  quote: ReactNode;
  source: string;
}) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-line bg-surface text-foreground">
      <div className="relative h-65 bg-[var(--cream-2)]">
        <Image src={img} alt={alt} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover object-top" />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
        <span className="text-[0.8rem] font-bold uppercase tracking-[0.12em] text-[var(--olive)]">{meta}</span>
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          {nums.map(([b, s]) => (
            <div key={s} className="rounded-2xl bg-background p-3 sm:p-3.5">
              <b className="block font-display text-[1.2rem] font-bold tracking-[-0.02em] sm:text-2xl">{b}</b>
              <span className="mt-0.5 block text-[0.8rem] leading-snug text-muted">{s}</span>
            </div>
          ))}
        </div>
        {quote}
        <p className="mt-auto text-sm text-muted">{source}</p>
      </div>
    </article>
  );
}
