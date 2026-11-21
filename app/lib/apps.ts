import type { Faq } from "./site";

/**
 * Every Cracktab Shopify app, in hub order. The hub grid, the footer column,
 * the sitemap and the per-app pages all read from this list.
 *
 * Copy comes from the content team's docs: "Shopify Apps Hub — Build
 * Instructions" for the cards and hub sections, and each app's
 * "Cracktab.com App Page" doc for its page.
 */

export const AI_GROWTH_KITS_URL = "https://aigrowthkits.app";

export const APPS_HUB_PATH = "/shopify-apps";

export type AppFeature = { title: string; body: string };

/** One row of the comparison table: a value per column, ours first. */
export type AppComparisonRow = { label: string; values: string[] };

/** Everything the shared app page template needs. */
export type AppPage = {
  /**
   * Without the brand — the root layout's title template appends it — unless
   * `seoTitleAbsolute` is set, for a doc's title tag that is already final.
   */
  seoTitle: string;
  seoTitleAbsolute?: boolean;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  subhead: string;
  /** App Store listing, without UTM params — see installUrl(). */
  appStoreUrl: string;
  /** Optional until the demo store exists. The button is hidden when empty. */
  demoUrl?: string;
  demoLabel: string;
  /**
   * The demo video: a YouTube id, or a self-hosted file (a public path, with
   * optional WebVTT captions). The video block is hidden when both are empty.
   */
  videoId?: string;
  videoFile?: { src: string; captions?: string };
  videoHeading: string;
  problems: string[];
  features: AppFeature[];
  steps?: string[];
  /**
   * Migration section, rendered as #migrate (outreach links to it), after
   * the block library.
   */
  migration?: {
    heading: string;
    body: string;
    cta: { label: string; href: string };
    steps: string[];
  };
  whoFor?: string[];
  /** Tiles in the block library grid (names match BlockIcon's keys). */
  blocks?: { heading: string; items: string[] };
  /**
   * Optional extra statement, e.g. AI SEO's "Why it's free". With
   * `bookCallLabel` it ends in a book-a-call button.
   */
  note?: { heading: string; quote: string; bookCallLabel?: string };
  /** `columns[0]` is this app; the others are the alternatives. */
  comparison?: { columns: string[]; rows: AppComparisonRow[] };
  faq: Faq[];
  /**
   * `supportLine` leads into a book-a-call link, labelled `bookCallLabel`
   * (default "Book a call with Cracktab.").
   */
  finalCta: {
    heading: string;
    supportLine?: string;
    bookCallLabel?: string;
    /** A second button beside Install. */
    secondary?: { label: string; href: string };
  };
  /**
   * Apps in the "Other Cracktab apps" row, by slug. An object swaps in a
   * page-specific line for that card.
   */
  otherApps: (string | { slug: string; line: string })[];
};

export type ShopifyApp = {
  slug: string;
  name: string;
  badge: string;
  line: string;
  chips: string[];
  /** Free to install — drives the `offers` price 0 in the hub schema. */
  free: boolean;
  /** Off-site home (AI Growth Kits). The card links out instead of to a page. */
  externalUrl?: string;
  /** Featured card — spans two grid columns from tablet up. */
  featured?: boolean;
  /**
   * Whether /shopify-apps/<slug> is live. Off until the app's page doc is
   * final: the card, footer and sitemap skip the link so nothing points at a
   * 404. Flip it on together with adding `page` below.
   */
  pageLive: boolean;
  page?: AppPage;
};

export const shopifyApps: ShopifyApp[] = [
  {
    slug: "ai-growth-kits",
    name: "AI Growth Kits",
    badge: "Flagship · CRO suite",
    line: "Six growth kits in one install: upsells, bundles, reviews, forms, AI SEO and analytics.",
    chips: ["Upsells", "Bundles", "Reviews", "Forms", "AI SEO", "Analytics"],
    free: false,
    externalUrl: AI_GROWTH_KITS_URL,
    featured: true,
    pageLive: false,
  },
  {
    slug: "ai-seo",
    name: "Cracktab AI SEO",
    badge: "Free",
    line: "Compress images, fix meta tags and alt text, and schedule AI blog posts.",
    chips: ["Image optimization", "Meta tags", "Alt text", "AI blogs"],
    free: true,
    pageLive: true,
    page: {
      seoTitle: "Free Shopify SEO App: Image Optimizer, Alt Text & Meta",
      // Long enough already; " · Cracktab" would push it past ~60 characters.
      seoTitleAbsolute: true,
      metaDescription:
        "Cracktab AI SEO is a free Shopify app with no limits. Compress images, fix meta descriptions, add alt text and schedule AI blog posts.",
      eyebrow: "Shopify app · Free",
      heading: "Free Shopify SEO app, with no limits",
      subhead:
        "Cracktab AI SEO finds missing meta tags, compresses heavy images, adds alt text and schedules AI blog posts. No paid plan. No caps.",
      appStoreUrl: "https://apps.shopify.com/cracktab-seo-booster",
      demoLabel: "View the demo store",
      videoHeading: "Watch a full SEO cleanup on a demo store",
      problems: [
        "Missing meta descriptions mean Google writes your snippet for you.",
        "3 MB product photos make mobile pages crawl.",
        "Images without alt text are invisible to image search.",
      ],
      features: [
        {
          title: "Find every SEO gap in one scan",
          body: "The audit lists products and collections with missing, duplicate or too-long meta titles and descriptions, so you know exactly what to fix.",
        },
        {
          title: "Fix meta tags in bulk",
          body: "Select products, review AI suggestions, edit what you want and save. No theme code.",
        },
        {
          title: "Compress images with one click",
          body: "Optimize All shrinks images over 1 MB while keeping them sharp, so pages load faster.",
        },
        {
          title: "Alt text for every photo",
          body: "Describe images for search engines and screen readers from one screen.",
        },
        {
          title: "AI blog posts on a schedule",
          body: "Draft posts around your products, edit them in your voice and set a publish date.",
        },
        {
          title: "A checklist that tells you what's next",
          body: "Plain-language tasks, ordered by impact.",
        },
      ],
      steps: [
        "Install from the Shopify App Store (about 30 seconds).",
        "Run the scan and open the checklist.",
        "Fix issues in bulk, then check back weekly as you add products.",
      ],
      whoFor: [
        "New stores setting up SEO for the first time",
        "Growing catalogs where SEO fell behind",
        "Stores with big lifestyle photos",
        "Agencies and freelancers cleaning up client stores",
      ],
      note: {
        heading: "Why it's free",
        quote:
          "We built Cracktab AI SEO from the checklists our agency runs on client stores. We keep it free so any merchant can cover the basics without a budget.",
      },
      comparison: {
        columns: ["Cracktab AI SEO", "Typical freemium SEO apps"],
        rows: [
          { label: "Price", values: ["Free", "Free plan, then monthly fee"] },
          { label: "Image limit", values: ["None", "Often capped per month"] },
          { label: "Bulk meta fixes", values: ["Yes", "Often paid"] },
          { label: "Alt text", values: ["Yes", "Varies"] },
          { label: "AI blog scheduling", values: ["Yes", "Rare or paid"] },
        ],
      },
      faq: [
        {
          q: "Is it really free?",
          a: "Yes. There's no paid plan and no limit on products or images.",
        },
        {
          q: "Will compressing images lower quality?",
          a: "The optimizer targets large files and keeps them visually sharp. You can review results before and after.",
        },
        {
          q: "Does it change my theme?",
          a: "No theme code edits are needed for meta tags or alt text.",
        },
        {
          q: "Should I publish AI blog posts as-is?",
          a: "No. Treat them as drafts, check facts and add your own voice.",
        },
        {
          q: "Can it guarantee rankings?",
          a: "No tool can. It fixes the on-page basics search engines look for.",
        },
      ],
      finalCta: {
        heading: "Clean up your Shopify SEO today",
        supportLine: "Need a full SEO strategy?",
      },
      otherApps: ["conversion-rate-optimizer", "widgetly-reviews", "ai-growth-kits"],
    },
  },
  {
    slug: "conversion-rate-optimizer",
    name: "Conversion Rate Optimizer",
    badge: "Free",
    line: "18 no-code conversion widgets with clicks tracked per widget.",
    chips: ["Upsells", "Timers", "Trust badges", "Stock alerts"],
    free: true,
    pageLive: true,
    page: {
      seoTitle: "Free Shopify CRO App: Upsells, Timers & Trust Badges",
      // Long enough already; " · Cracktab" would push it past ~60 characters.
      seoTitleAbsolute: true,
      metaDescription:
        "Add 18 no-code conversion widgets to your Shopify store: upsells, countdown timers, stock indicators and trust blocks, with clicks tracked per widget.",
      eyebrow: "Shopify app · Free",
      heading: "Free Shopify CRO app with 18 no-code widgets",
      subhead:
        "Add upsells, countdown timers, stock indicators and trust blocks from the theme editor, then see which widgets shoppers click.",
      appStoreUrl: "https://apps.shopify.com/conversion-rate-optimizer-1",
      demoLabel: "See it on a demo store",
      videoHeading: "Watch 5 CRO fixes on one product page",
      problems: [
        "Shoppers leave product pages with unanswered questions.",
        "Shoppers check out with one item when a small add-on would fit.",
        "You add widgets but never know which ones pay off.",
      ],
      features: [
        {
          title: "Upsells and cross-sells",
          body: "Offer what pairs well on product and cart pages.",
        },
        {
          title: "Urgency you can stand behind",
          body: "Countdown timers and stock indicators to add urgency.",
        },
        {
          title: "Cart add-ons",
          body: "Suggest small extras in the cart drawer and on the cart page.",
        },
        {
          title: "Trust blocks",
          body: "Guarantee banner, benefits grid, payment icons, FAQ accordions, comparison tables and logo sliders.",
        },
        {
          title: "No code",
          body: "Every widget is added, moved and styled in the Shopify theme editor.",
        },
        {
          title: "Clicks per widget",
          body: "Impressions, clicks and click-through rate for every widget in one dashboard.",
        },
      ],
      // The app's own list ("18 conversion widgets": 12 theme blocks,
      // 3 sections, 3 app embeds), as read in the app on the demo store.
      blocks: {
        heading: "Widget library",
        items: [
          "Upsell",
          "Cart upsell",
          "Countdown timer",
          "Stock indicator",
          "Social proof",
          "Guarantee banner",
          "Benefits grid",
          "Payment icons",
          "Estimated delivery",
          "Features",
          "Copy discount",
          "Badge",
          "Direct checkout",
          "Sticky add to cart",
          "Announcement bar",
          "FAQ accordion",
          "Comparison table",
          "Logo slider",
        ],
      },
      steps: [
        "Install",
        "Open the theme editor and add blocks",
        "Watch the analytics and keep what works",
      ],
      whoFor: [
        "Stores with traffic but flat sales",
        "Brands not ready for a full app stack",
        "Merchants who want to start CRO small",
        "Agencies building client stores",
      ],
      note: {
        heading: "From the agency that does CRO for a living",
        quote:
          "Cracktab has worked on 170+ Shopify stores. These blocks are the fixes we add most often in our CRO audits.",
        bookCallLabel: "Book a CRO call",
      },
      comparison: {
        columns: ["Conversion Rate Optimizer", "Single-purpose apps", "Big all-in-one suites"],
        rows: [
          { label: "Price", values: ["Free", "Several subscriptions", "One larger subscription"] },
          { label: "Widgets", values: ["18 conversion widgets", "One each", "40+ mixed tools"] },
          { label: "Clicks per widget", values: ["Yes", "Rarely", "Varies"] },
          { label: "Theme editor native", values: ["Yes", "Varies", "Varies"] },
        ],
      },
      // The doc's "Are the timers real?" and "How is revenue attributed?"
      // answers are left out until the app's behaviour is confirmed.
      faq: [
        {
          q: "Will it slow my store?",
          a: "Blocks are theme app extensions and only load where you place them.",
        },
        {
          q: "Does it work on checkout?",
          a: "No. Widgets work on product pages, the cart and other theme pages; the app adds nothing to checkout.",
        },
        {
          q: "Is it free?",
          a: "Yes, currently free to install and use.",
        },
      ],
      finalCta: {
        heading: "Give shoppers more reasons to buy today",
        supportLine: "Want a full CRO audit?",
        bookCallLabel: "Book a call.",
      },
      otherApps: [
        {
          slug: "ai-growth-kits",
          line: "Want upsells, bundles, reviews and forms together? See AI Growth Kits",
        },
        "ai-seo",
        "widgetly-reviews",
      ],
    },
  },
  {
    slug: "widgetly-reviews",
    name: "Widgetly Reviews",
    badge: "Free",
    line: "Photo reviews, shopper Q&A and AI import from your old reviews app.",
    chips: ["Photo reviews", "Q&A", "AI import", "Klaviyo"],
    free: true,
    pageLive: true,
    // Copy from the content team's page doc. Claims the live App Store
    // listing doesn't state are left out: the "Our take on honest reviews"
    // quote (replying to reviews) and the FAQs on moderating/replying and
    // on keeping review dates and photos on import.
    page: {
      seoTitle: "Free Shopify Reviews App with Photo Reviews & Q&A | Widgetly",
      seoTitleAbsolute: true,
      metaDescription:
        "Widgetly Reviews adds photo and video reviews and a Q&A widget to Shopify, and imports reviews from Judge.me, Yotpo or any CSV with AI. Free.",
      eyebrow: "Shopify app · Free",
      heading: "Photo reviews and Q&A for Shopify, free",
      subhead:
        "Collect reviews with photos, answer shopper questions on the product page, and move your old reviews over in minutes with AI import.",
      appStoreUrl: "https://apps.shopify.com/cracktab-reviews-and-loyalty",
      demoLabel: "See the demo store",
      videoHeading: "Import reviews and add Q&A in 6 minutes",
      problems: [
        "No reviews, no trust: shoppers leave to look elsewhere.",
        "Unanswered questions (fit, materials, shipping) end up as abandoned carts.",
        "Moving reviews between apps is messy, so stores stay on tools they've outgrown.",
      ],
      features: [
        {
          title: "Photo and video reviews",
          body: "Star ratings and customer media on every product page.",
        },
        {
          title: "Built-in Q&A",
          body: "Shoppers ask, you answer, everyone sees it.",
        },
        {
          title: "AI review import",
          body: "Upload a CSV or JSON export from Judge.me, Yotpo or anywhere else. AI maps the fields.",
        },
        {
          title: "Klaviyo review requests",
          body: "Ask buyers for reviews after they've used the product.",
        },
        {
          title: "Your brand, your style",
          body: "Color presets and custom CSS.",
        },
        {
          title: "Display options",
          body: "Carousels, grids, filtering and an all-reviews page.",
        },
      ],
      // The contact form has no topic preset yet, so this is plain /contact.
      migration: {
        heading: "Moving from another reviews app?",
        body: "Shopify retired its own Product Reviews app, and many stores are still on it. Export your reviews, upload the file to Widgetly, and AI does the column matching. Need a hand? We'll do the migration for you, free.",
        cta: { label: "Request free migration", href: "/contact" },
        steps: [
          "Export from your current app",
          "Upload to Widgetly",
          "Check the preview and publish",
        ],
      },
      whoFor: [
        "Stores leaving the retired Shopify Product Reviews app",
        "Small stores that need reviews without a big monthly bill",
        "Fashion and gear stores with fit questions",
        "Klaviyo users",
      ],
      comparison: {
        columns: ["Widgetly Reviews", "Typical free plans elsewhere"],
        rows: [
          { label: "Price", values: ["Free", "Free with paid upgrades"] },
          { label: "Photo reviews", values: ["Yes", "Often limited"] },
          { label: "Q&A", values: ["Built in", "Often a separate app or paid"] },
          { label: "AI import from any file", values: ["Yes", "Usually fixed formats"] },
          { label: "Klaviyo review requests", values: ["Yes", "Varies"] },
        ],
      },
      faq: [
        {
          q: "Can I import from Judge.me or Yotpo?",
          a: "Yes, upload their CSV or JSON export. Other formats work too.",
        },
        {
          q: "Does it work with Klaviyo?",
          a: "Yes, use the review request pages in a Klaviyo post-purchase flow.",
        },
        {
          q: "Is it free?",
          a: "Yes, free to install and use.",
        },
      ],
      finalCta: {
        heading: "Turn shoppers' questions into confidence",
        secondary: { label: "Request free migration", href: "/contact" },
      },
      otherApps: ["ai-growth-kits", "conversion-rate-optimizer", "ai-seo"],
    },
  },
  {
    slug: "custom-diamond-ring-builder",
    name: "Custom Diamond Ring Builder",
    badge: "Jewelry",
    line: "Let shoppers build their own ring: setting, diamond, metal and size, step by step.",
    chips: [],
    free: false,
    pageLive: true,
    // Copy comes from the live App Store listing, the listing instructions
    // doc, and the FAQ and setup guide on aigrowthkits.app. There is no
    // cracktab.com page doc for this app yet.
    page: {
      seoTitle: "Diamond Ring Builder App with Live Pricing for Shopify",
      // Long enough already; " · Cracktab" would push it past ~60 characters.
      seoTitleAbsolute: true,
      metaDescription:
        "Let shoppers build made-to-order diamond rings on your product page, priced live from your own rate sheet. Free plan for up to 5 ring products.",
      eyebrow: "Shopify app · Free plan available",
      heading: "Custom Diamond Ring Builder",
      subhead:
        "Sell made-to-order diamond rings online. Shoppers pick each stone and see your price update live.",
      appStoreUrl: "https://apps.shopify.com/custom-ring-creator",
      demoLabel: "View demo store",
      videoId: "GXBFqyEXrHs",
      videoHeading: "Shoppers build and price a diamond ring live",
      problems: [
        "Made-to-order diamond rings have a different price for every stone combination, which standard product variants can't handle.",
        "Your shoppers want to design their ring and see the price now.",
        "Price-on-request makes them wait, and some don't come back.",
      ],
      features: [
        {
          title: "Build and price a ring on the product page",
          body: "Shoppers choose origin, shape, carat, color, clarity and ring size, and the total updates as they go.",
        },
        {
          title: "Your rate sheet becomes live pricing",
          body: "Upload your diamond rate sheet as a CSV, or add and edit stones by hand. The whole file is checked before anything is saved.",
        },
        {
          title: "Only stones you have priced are shown",
          body: "Only combinations you have priced are shown, so no one orders a stone you can't supply.",
        },
        {
          title: "A ring photo for every carat weight",
          body: "Assign a photo to each carat weight for a shape. A carat left blank falls back to the product photo.",
        },
        {
          title: "Match the selector to your theme",
          body: "Restyle the selector to match your theme: colors, layout, pills or dropdowns. A live preview shows the result before you save.",
        },
        {
          title: "Every spec lands on the Shopify order",
          body: "Every choice is saved on the cart and order, ready for your workshop.",
        },
      ],
      steps: [
        "Install Custom Diamond Ring Builder from the Shopify App Store and approve the permissions.",
        "Load your diamond prices: upload your rate sheet as a CSV.",
        "Add the selector to your theme and place a test order.",
      ],
      faq: [
        {
          q: "What format does the price sheet need?",
          a: "A CSV file with a header row and these columns: shape, origin, carat, colour, clarity, price. An image_url column is optional.",
        },
        {
          q: "How is the ring total calculated?",
          a: "The total is the ring's base price plus the price of the selected stone. It is calculated on the app's server from your price data, and again when the ring is added to the cart.",
        },
        {
          q: "Does the specification reach the order?",
          a: "Yes. Shape, diamond origin, carat, color, clarity, ring size and the diamond price are saved as line item properties, so they appear in the cart and on the order in your Shopify admin.",
        },
        {
          q: "Why is a carat, color or clarity missing from the selector?",
          a: "The selector only offers combinations that have a price. If a stone is missing, add a row for that shape, origin, carat, color and clarity to your price data.",
        },
        {
          q: "Does it work with my theme?",
          a: "The selector is a theme app block, which you add to the product template in the theme editor, so no theme code changes are needed.",
        },
        {
          q: "What does each plan include?",
          a: "Free covers up to 5 ring products and 3 diamond shapes. Studio covers up to 25 ring products with unlimited shapes, custom diamond origins and ring size lists. Atelier adds unlimited ring products and custom CSS. Current prices and trial length are shown on the app's Shopify App Store listing.",
        },
      ],
      finalCta: { heading: "Build it. Price it. Live." },
      otherApps: ["ai-seo", "conversion-rate-optimizer", "ai-growth-kits"],
    },
  },
];

export const appPath = (app: ShopifyApp) => `${APPS_HUB_PATH}/${app.slug}`;

/** Apps whose cracktab.com page is live. */
export const appsWithPages = () =>
  shopifyApps.filter(
    (app): app is ShopifyApp & { page: AppPage } => app.pageLive && !!app.page,
  );

/**
 * Where an app's card links: its page when live, aigrowthkits.app for AI
 * Growth Kits, otherwise nowhere yet.
 */
export function appHref(app: ShopifyApp): { href: string; external: boolean } | null {
  if (app.externalUrl) return { href: app.externalUrl, external: true };
  if (app.pageLive && app.page) return { href: appPath(app), external: false };
  return null;
}

/**
 * App Store link with the UTM convention from the hub doc, so Partner
 * Dashboard listing analytics show which page and position sent the install.
 */
export function installUrl(app: ShopifyApp & { page: AppPage }, position: "hero" | "footer") {
  const params = new URLSearchParams({
    utm_source: "cracktab.com",
    utm_medium: "app_page",
    utm_campaign: app.slug,
    utm_content: position,
  });
  return `${app.page.appStoreUrl}?${params.toString()}`;
}

/**
 * Image slots per app, as public paths without extension. A slot renders only
 * when a matching file exists under public/ (see findPublicAsset).
 *
 *  • icon       — app icon (square, from the App Store listing)
 *  • card       — small UI vignette for the hub card
 *  • hero       — App Store feature image, 1600×900
 *  • feature-N  — App Store screenshot for feature row N (1-based), 1600×900
 *  • video      — click-to-play thumbnail for the walkthrough, 1280×720
 */
export const appAsset = (slug: string, slot: string) => `/apps/${slug}/${slot}`;

export const hubFaq: Faq[] = [
  {
    q: "Are these apps free?",
    a: "Cracktab AI SEO, Conversion Rate Optimizer and Widgetly Reviews are free to install. AI Growth Kits has its own plans on aigrowthkits.app.",
  },
  {
    q: "Will they slow down my store?",
    a: "Storefront blocks load through Shopify theme app extensions and only on the pages where you add them.",
  },
  {
    q: "Do they work with my theme?",
    a: "They work with Online Store 2.0 themes, including Dawn and Horizon. Add blocks from the theme editor.",
  },
  {
    q: "Who do I contact for help?",
    a: "Use the support link on each app page or email the support address in the app listing.",
  },
];

export const appPicker: { goal: string; app: string }[] = [
  { goal: "Get found on Google and speed up images", app: "ai-seo" },
  { goal: "Add upsells, urgency and trust without code", app: "conversion-rate-optimizer" },
  { goal: "Collect photo reviews and answer questions", app: "widgetly-reviews" },
  {
    goal: "Run upsells, bundles, reviews, forms, SEO and analytics in one app",
    app: "ai-growth-kits",
  },
];

export const agencyReasons: { title: string; body: string }[] = [
  { title: "Built from client work.", body: "Every feature started as a fix we made on a real store." },
  {
    title: "No-code by default.",
    body: "Blocks live in the theme editor, so you change them without a developer.",
  },
  { title: "Real support.", body: "You talk to the people who built the app." },
];
