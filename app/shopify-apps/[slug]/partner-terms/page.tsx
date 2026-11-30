import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../../../components/PageHeader";
import {
  PARTNER_APP_SLUG,
  PARTNER_TERMS_PATH,
  PARTNER_TERMS_UPDATED,
  PARTNERS_PATH,
  partnerTerms,
} from "../../../lib/partnerProgram";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: PARTNER_APP_SLUG }];
}

export const metadata: Metadata = {
  title: "Ring Builder Partner Terms",
  description:
    "Commission, payouts and rules for partners who refer stores to the Custom Diamond Ring Builder Shopify app.",
  alternates: { canonical: PARTNER_TERMS_PATH },
};

export default function PartnerTermsPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Custom Diamond Ring Builder Partner Terms" />
      <section className="pb-24">
        <div className="mx-auto w-full max-w-360 px-5 sm:px-8">
          <div className="max-w-3xl text-base leading-relaxed text-muted">
            <p className="mb-10 text-sm text-white/70">Last updated: {PARTNER_TERMS_UPDATED}</p>
            <div className="space-y-10">
              {partnerTerms.map((section) => (
                <div key={section.heading}>
                  <h2 className="mb-3 font-display text-xl font-semibold text-white">{section.heading}</h2>
                  {section.body && <p>{section.body}</p>}
                  {section.items && (
                    <ul className="list-disc space-y-2 pl-5">
                      {section.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
            <p className="mt-10">
              <Link href={PARTNERS_PATH} className="text-white underline hover:text-accent">
                Back to the partner program
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
