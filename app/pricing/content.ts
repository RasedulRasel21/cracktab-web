import type { Faq } from "../lib/site";

/**
 * Everything the /pricing page says, in one place. Prices, limits and claims
 * come from the pricing mockup Rasel approved (December 2026): change them
 * here and nowhere else, and only with his sign-off.
 */

export type Billing = "monthly" | "quarterly";

export type PlanFeature = {
  /** Bold lead-in, if any. */
  strong?: string;
  text: string;
  /** Bold words that sit after `text`, e.g. "up to <b>5 hours</b>". */
  strongAfter?: string;
  tail?: string;
};

export type Plan = {
  id: "starter" | "growth" | "premium";
  name: string;
  for: string;
  /** Monthly price on each billing period, formatted. */
  price: Record<Billing, string>;
  note: Record<Billing, string>;
  fit: string;
  fitSub: string;
  /** "Everything in Starter, plus" — the plans below build on each other. */
  everything?: string;
  features: PlanFeature[];
  cta: string;
  popular?: boolean;
};

const monthlyNote = "Billed monthly. Cancel any time.";

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    for: "Every part of our CRO process, at a lighter monthly pace for growing stores.",
    price: { monthly: "990", quarterly: "891" },
    note: { monthly: monthlyNote, quarterly: "$2,673 billed every 3 months." },
    fit: "Best for under 30,000 sessions a month",
    fitSub: "Typically $300K–$1M a year in sales",
    features: [
      { strong: "Full conversion audit", text: " in week one, every leak ranked by revenue impact" },
      { text: "Analytics and tracking check (GA4, Shopify, Meta pixel)" },
      { text: "Heatmaps and session recordings reviewed every month" },
      { strong: "Up to 4 CRO fixes", text: " designed, built and shipped each month" },
      { text: "Product page, cart and collection improvements" },
      { text: "Before/after tracking on every change" },
      { text: "Store upkeep: up to ", strongAfter: "5 hours", tail: " of small tasks a month" },
      { text: "Monthly report and a 30-minute review call" },
      { strong: "A/B testing:", text: " up to 2 tests each month, with a testing roadmap" },
      { text: "Shopper research: surveys, reviews and support tickets, once a quarter" },
      { strong: "1 new landing page", text: " or page template every 6 months" },
      { text: "Klaviyo: one flow or campaign template a quarter" },
      { text: "Technical SEO and speed check every quarter" },
      { text: "Email support, reply within 1 business day" },
    ],
    cta: "Start with Starter",
  },
  {
    id: "growth",
    name: "Growth",
    for: "Continuous A/B testing for brands with steady traffic and paid ads.",
    price: { monthly: "1,500", quarterly: "1,350" },
    note: { monthly: monthlyNote, quarterly: "$4,050 billed every 3 months." },
    fit: "Best for 30,000–150,000 sessions a month",
    fitSub: "Typically $1M–$5M a year in sales",
    everything: "Everything in Starter, plus",
    features: [
      { strong: "A/B testing:", text: " up to 4 tests each month" },
      { text: "Prioritised testing roadmap, updated monthly" },
      { text: "Shopper research every month: surveys, reviews and support tickets" },
      { strong: "AOV levers:", text: " bundles, upsells, cross-sells and a free-shipping bar" },
      { text: "Winning variants coded into your theme, not left in a testing tool" },
      { strong: "1 new landing page", text: " or product page template a quarter" },
      { text: "Klaviyo: one flow or campaign template every 2 months" },
      { text: "Technical SEO and speed check every 2 months" },
      { text: "Shopify Plus, B2B and multi-market support" },
      { text: "Store upkeep: up to ", strongAfter: "10 hours", tail: " a month" },
      { text: "Shared Slack channel and a call every 2 weeks" },
      { text: "Reply within 1 business day" },
    ],
    cta: "Start with Growth",
    popular: true,
  },
  {
    id: "premium",
    name: "Premium",
    for: "Your full ecommerce team: CRO, store management, email and SEO.",
    price: { monthly: "2,000", quarterly: "1,800" },
    note: { monthly: monthlyNote, quarterly: "$5,400 billed every 3 months." },
    fit: "Best for 100,000+ sessions a month",
    fitSub: "Typically $3M–$10M a year in sales",
    everything: "Everything in Growth, plus",
    features: [
      { strong: "A/B testing:", text: " up to 6 tests each month" },
      { strong: "1 new landing page", text: " every month for launches and ad campaigns" },
      { text: "Klaviyo: one flow or campaign template built or improved each month" },
      { text: "Monthly technical SEO and speed check (Google PageSpeed)" },
      { text: "Dedicated project manager" },
      {
        text: "Store management: up to ",
        strongAfter: "20 hours",
        tail: " a month for products, promos, apps and theme updates",
      },
      { text: "Weekly call, same-business-day replies" },
    ],
    cta: "Start with Premium",
  },
];

export const auditSteps = [
  "Page-by-page review of your homepage, collections, product pages and cart, on mobile and desktop",
  "Analytics and funnel check, so we know where shoppers actually drop off",
  "Every issue ranked by revenue impact and effort, with screenshots",
  "A 90-day roadmap with the first three tests or fixes we'd run",
  "A 45-minute walkthrough call with recording",
];

/** A comparison-table cell: a tick, a dash, or plain text. */
export type Cell = true | false | string;

export type CompareRow = { feature: string; sub?: string; values: [Cell, Cell, Cell] };
export type CompareGroup = { group: string; rows: CompareRow[] };

export const compareGroups: CompareGroup[] = [
  {
    group: "Research",
    rows: [
      { feature: "Full conversion audit", sub: "Week one, then refreshed every quarter", values: [true, true, true] },
      { feature: "Analytics and tracking check", values: [true, true, true] },
      { feature: "Heatmap and session recording review", values: ["Monthly", "Monthly", "Every 2 weeks"] },
      { feature: "Shopper surveys, review and support-ticket mining", values: ["Quarterly", "Monthly", "Monthly"] },
      { feature: "Competitor benchmark", values: ["Once a year", "Twice a year", "Quarterly"] },
    ],
  },
  {
    group: "Build & test",
    rows: [
      { feature: "CRO fixes designed, built and shipped", values: ["Up to 4 a month", "Up to 6 a month", "Up to 8 a month"] },
      { feature: "A/B tests a month", values: ["Up to 2", "Up to 4", "Up to 6"] },
      { feature: "Testing roadmap", values: [true, true, true] },
      { feature: "Bundles, upsells, cross-sells, free-shipping bar", values: ["1 lever a month", true, true] },
      { feature: "New landing page or page template", values: ["1 every 6 months", "1 a quarter", "1 a month"] },
      { feature: "Winners coded into your theme", values: [true, true, true] },
    ],
  },
  {
    group: "Store team",
    rows: [
      {
        feature: "Store upkeep and management hours",
        sub: "Products, promos, apps, theme updates",
        values: ["5 h", "10 h", "20 h"],
      },
      { feature: "Klaviyo flow or campaign template", values: ["1 a quarter", "1 every 2 months", "1 a month"] },
      { feature: "Technical SEO and speed check", values: ["Quarterly", "Every 2 months", "Monthly"] },
      { feature: "Shopify Plus, B2B and multi-market", values: [false, true, true] },
    ],
  },
  {
    group: "Reporting & support",
    rows: [
      { feature: "Monthly report with revenue per visitor", values: [true, true, true] },
      { feature: "Review calls", values: ["Monthly", "Every 2 weeks", "Weekly"] },
      { feature: "Channel", values: ["Email", "Shared Slack", "Slack and a project manager"] },
      { feature: "Response time", values: ["1 business day", "1 business day", "Same business day"] },
      { feature: "Contract", values: ["Month to month", "Month to month", "Month to month"] },
    ],
  },
];

export const notIncluded = [
  {
    title: "Running your paid ads",
    body: "We make the store convert the traffic your ads already buy. We don't manage Meta or Google ad accounts.",
  },
  {
    title: "Full store rebuilds or migrations",
    body: "A new theme or a move from WooCommerce is a separate project with its own quote.",
  },
  {
    title: "Third-party app fees",
    body: "Testing, heatmap and review tools bill you directly. We recommend the cheapest tool that does the job.",
  },
  {
    title: "Product photography and video",
    body: "We'll tell you exactly which shots to take, and design around them.",
  },
  {
    title: "SEO content and link building",
    body: "Plans include technical SEO and speed checks. Blog writing and backlinks are a separate SEO service.",
  },
  {
    title: "Guaranteed results",
    body: "Nobody honest can promise a conversion rate. We promise the process, the reporting and the work.",
  },
];

export const first90Days = [
  {
    when: "Week 1",
    title: "Audit & access",
    body: "Kick-off call, store and analytics access, then a full audit with every revenue leak ranked.",
  },
  {
    when: "Weeks 2–3",
    title: "First changes live",
    body: "Research finished, roadmap agreed, and the first fix or A/B test goes live on your store.",
  },
  {
    when: "Month 2",
    title: "First winners",
    body: "Tests need 2–4 weeks of traffic to read. The first winners are typically shipped this month.",
  },
  {
    when: "Every month",
    title: "Report & repeat",
    body: "A monthly report in plain numbers: what we shipped, what won, what lost, and next month's plan.",
  },
];

export const comparison = [
  {
    label: "Hire in-house",
    big: "4 people",
    body: "An ecommerce manager, a designer, a developer and a CRO analyst.",
    points: [
      "Months of recruiting before work starts",
      "Salaries, benefits and tools on top",
      "Hard to scale down in a slow season",
    ],
  },
  {
    label: "Typical CRO agency",
    big: "$3,500–$15,000+",
    body: "per month, often with a 6 to 12-month minimum.",
    points: [
      "Usually built for $3M+ brands with 50,000+ sessions",
      "Strategy and design often split from development",
      "Locked in before you've seen a single result",
    ],
  },
  {
    label: "Cracktab",
    big: "$990–$2,000",
    body: "per month, month to month.",
    points: [
      "Starts in week one, first change live in 2–3 weeks",
      "Research, design, code and testing in one team",
      "Built for $300K–$10M brands. Cancel any time",
    ],
    us: true,
  },
];

export const proofStats = [
  { value: "173+", label: "Stores built" },
  { value: "35+", label: "Returning clients" },
  { value: "7 yrs", label: "On Shopify" },
  { value: "5", label: "Apps on the Shopify App Store" },
];

export const pricingFaq: Faq[] = [
  {
    q: "Is there a contract or minimum term?",
    a: "No. Every plan is month to month. You can change plans or cancel with 30 days' notice. Quarterly billing is optional and simply saves you 10%.",
  },
  {
    q: "Which plan should I choose?",
    a: "Every plan includes the full process: research, fixes, A/B tests, landing pages, email and SEO checks. What changes is how much we do each month. Starter runs up to 2 tests a month and suits stores under about 30,000 sessions, where each test takes longer to read. Growth runs up to 4 tests a month with monthly research. Premium runs up to 6, adds a landing page every month and gives you a project manager. Not sure? The free audit call will tell you.",
  },
  {
    q: "How fast will I see results?",
    a: "Research and the first change go live within 2–3 weeks. A/B tests need 2–4 weeks of traffic each, so the first winners usually ship in month two. We don't promise a percentage. We report every result, including the tests that lose.",
  },
  {
    q: "Who will actually work on my store?",
    a: "One in-house team: a CRO strategist, a designer and a Shopify developer, with a project manager on Premium. There is no hand-off between agencies. You talk to the people who do the work.",
  },
  {
    q: "We already have a developer or an agency. Does this still work?",
    a: "Yes. Many clients keep their ads agency or in-house developer. We focus on conversion: research, testing and the changes that come out of it, and we coordinate with your team on anything that touches their work.",
  },
  {
    q: "Do I need to buy any tools?",
    a: "Usually one or two. Every plan uses an A/B testing app and benefits from heatmaps. We recommend the cheapest option that fits your traffic. Some have free tiers. App fees are paid directly to the app, not to us.",
  },
  {
    q: "What if I need more hours or tests in a busy month?",
    a: "Move up a plan for that month and back down afterwards, or ask us for a quote for the extra work. Unused hours don't roll over, but we'll tell you before you run out.",
  },
  {
    q: "Do you work with Shopify Plus?",
    a: "Yes, including checkout extensibility, B2B and multi-market stores, on Growth and Premium.",
  },
];
