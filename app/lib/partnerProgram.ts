/**
 * The Custom Diamond Ring Builder partner program. One source for the partner
 * page and its terms, so the two can't disagree.
 */

export const PARTNER_APP_SLUG = "custom-diamond-ring-builder";
export const PARTNERS_PATH = `/shopify-apps/${PARTNER_APP_SLUG}/partners`;
export const PARTNER_TERMS_PATH = `/shopify-apps/${PARTNER_APP_SLUG}/partner-terms`;
export const PARTNER_TERMS_UPDATED = "November 30, 2026";

export const partnerEarnings = [
  { plan: "Studio", price: "$49", share: "$14.70" },
  { plan: "Atelier", price: "$149", share: "$44.70" },
];

export const partnerSteps = [
  "Request an invitation. We approve a small group and send you a referral code.",
  "Share the app and your code. The merchant enters the code in the app after installing.",
  "Once the merchant's first charge is paid, you start earning.",
];

export const partnerTypes = [
  "Shopify agencies with jewelry clients",
  "Diamond wholesalers",
  "Jewelry CAD designers and photographers",
  "Jewelry business coaches and YouTubers",
  "Jewelry theme developers",
];

export const partnerFaq = [
  {
    q: "How much do I earn?",
    a: "30% of net revenue from each store you refer, for 24 months. Net revenue is what we receive after Shopify's share and fees, less refunds. The first 5 partners keep 30% for life.",
  },
  {
    q: "How long is the referral window?",
    a: "90 days from the merchant's first click.",
  },
  {
    q: "How are stores matched to me?",
    a: "By your referral code, which the merchant enters in the app.",
  },
  {
    q: "When do I get paid?",
    a: "Monthly, by the 15th, through PayPal or Wise, from $50. Each commission is held for 30 days to cover refunds and quick uninstalls.",
  },
  {
    q: "When does a commission stop?",
    a: "After 24 months, or 30 days after the store uninstalls or drops to the free plan, whichever comes first. For the first 5 partners the 24-month limit doesn't apply.",
  },
  {
    q: "What do agencies get?",
    a: "Free Atelier on demo stores and on up to 2 client stores you manage, if you prefer that to commission on those two.",
  },
];

/** Plain paragraphs or bullet lists, rendered in order on the terms page. */
export const partnerTerms: { heading: string; body?: string; items?: string[] }[] = [
  {
    heading: "Commission",
    body: "You earn 30% of net revenue from each store you refer, for 24 months per store. Net revenue is what Cracktab receives after Shopify's share and fees, less refunds. The first 5 approved partners earn 30% for as long as the store stays on a paid plan.",
  },
  {
    heading: "When a referral counts",
    body: "The store comes through you within 90 days of the first click and gives your referral code, its free trial ends, and Shopify's first charge is paid. Each commission is held for 30 days. Commission stops 30 days after the store uninstalls or drops to the free plan.",
  },
  {
    heading: "Payouts",
    body: "We pay monthly, by the 15th, through PayPal or Wise, once you are owed at least $50.",
  },
  {
    heading: "Agency option",
    body: "Agencies can take free Atelier on demo stores and on up to 2 client stores they manage, instead of commission on those two.",
  },
  {
    heading: "You must not",
    items: [
      "Bid on “AI Growth Kits” or “Custom Diamond Ring Builder” in Google or App Store ads.",
      "Offer or ask for App Store reviews in exchange for anything.",
      "Claim “Built for Shopify”, invent results, or promise features the listing doesn't show.",
      "Refer stores you own, or use coupon or cashback sites.",
      "Pose as us, Shopify, or Shopify Support.",
    ],
  },
  {
    heading: "You must",
    items: [
      "Disclose your referral clearly, for example “I earn a commission if you sign up”.",
      "Use only the approved screenshots, videos and claims from the partner kit.",
    ],
  },
  {
    heading: "Fraud checks and breaking a rule",
    body: "We check referrals monthly. The first time you break a rule you get a warning. After that, unpaid commission is cancelled and your partner account is closed.",
  },
];
