import type { Metadata } from "next";
import Link from "next/link";
import Accordion from "../../../components/Accordion";
import PageHeader from "../../../components/PageHeader";
import {
  PARTNER_APP_SLUG,
  PARTNER_TERMS_PATH,
  PARTNERS_PATH,
  partnerEarnings,
  partnerFaq,
  partnerSteps,
  partnerTypes,
} from "../../../lib/partnerProgram";
import PartnerForm from "./PartnerForm";

// Only this one app has a partner program; every other slug is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: PARTNER_APP_SLUG }];
}

export const metadata: Metadata = {
  title: "Ring Builder Partner Program: Earn 30%",
  description:
    "Refer jewelry stores to Custom Diamond Ring Builder for Shopify and earn 30% of net revenue from each one for 24 months. Invite-only.",
  alternates: { canonical: PARTNERS_PATH },
};

function Section({ heading, id, children }: { heading: string; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-16 px-5 pb-20 sm:px-8 sm:pb-24">
      <div className="mx-auto w-full max-w-360 border-t border-line pt-12">
        <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold leading-[1.1] tracking-tight text-white">
          {heading}
        </h2>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

export default function PartnersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Custom Diamond Ring Builder partners"
        title="Earn 30% for 24 months"
        subtitle="Refer jewelry stores to Custom Diamond Ring Builder and earn 30% of net revenue from each one for 24 months. The first 5 partners keep 30% for life. Partners are invited, and the group is kept to 10–15."
        action={
          <a
            href="#apply"
            className="inline-flex h-13 items-center justify-center rounded-full bg-foreground px-8 font-display text-sm font-semibold uppercase tracking-wide text-background transition-colors hover:bg-foreground-strong"
          >
            Request an invitation
          </a>
        }
      />

      <Section heading="What you earn per store">
        <table className="w-full max-w-3xl text-left text-sm">
          <thead>
            <tr className="border-b border-line text-xs font-semibold uppercase tracking-[0.12em] text-muted">
              <th scope="col" className="py-4 pr-4">Plan</th>
              <th scope="col" className="py-4 pr-4">Price a month</th>
              <th scope="col" className="py-4">You earn a month</th>
            </tr>
          </thead>
          <tbody>
            {partnerEarnings.map((row) => (
              <tr key={row.plan} className="border-b border-line">
                <th scope="row" className="py-4 pr-4 font-medium text-white">{row.plan}</th>
                <td className="py-4 pr-4 text-muted">{row.price}</td>
                <td className="py-4 font-semibold text-white">{row.share}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-sm text-muted">
          Before Shopify&apos;s fees, so the net amount is a little lower.
        </p>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-white">
          Every merchant you refer also gets a free 30-minute setup call.
        </p>
      </Section>

      <Section heading="How it works">
        <ol className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {partnerSteps.map((step, i) => (
            <li key={step} className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <span className="font-display text-sm font-semibold uppercase tracking-[0.15em] text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-4 text-base leading-relaxed text-white">{step}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section heading="Who it's for">
        <ul className="flex flex-wrap gap-3">
          {partnerTypes.map((type) => (
            <li key={type} className="rounded-full border border-line px-5 py-2.5 text-sm font-medium text-white/80">
              {type}
            </li>
          ))}
        </ul>
      </Section>

      <Section heading="FAQ">
        <div className="max-w-3xl">
          <Accordion items={partnerFaq} />
          <p className="mt-6 text-sm text-muted">
            The full rules are in the{" "}
            <Link href={PARTNER_TERMS_PATH} className="text-white underline hover:text-accent">
              partner terms
            </Link>
            .
          </p>
        </div>
      </Section>

      <Section heading="Request an invitation" id="apply">
        <div className="max-w-3xl">
          <PartnerForm />
        </div>
      </Section>
    </>
  );
}
