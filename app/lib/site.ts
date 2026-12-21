import { APPS_HUB_PATH, appHref, shopifyApps } from "./apps";

export const CALENDLY_URL = "https://calendly.com/cracktab2025/30min";

/** `external: true` renders a plain anchor that opens in a new tab. */
export type NavLink = { label: string; href: string; external?: boolean };

// Primary menu group. Shopify Apps goes to the apps hub; the mobile menu is a
// flat list, so it stays one link rather than a dropdown of every app.
export const primaryNav: NavLink[] = [
  { label: "Our Works", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "How We Work", href: "/how-we-work" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  // Shopify Themes, Shopify Apps and Blog are linked from the footer only.
];

// Secondary, lighter group
export const secondaryNav: NavLink[] = [
  { label: "FAQ", href: "/faq" },
  { label: "Imprint", href: "/imprint" },
  { label: "Privacy Policy", href: "/privacy" },
];

// ------------------------------------------------------------------
//  Section 2 — Services
// ------------------------------------------------------------------
export type Service = {
  title: string;
  description: string;
  href: string;
  tag?: string;
  featured?: boolean;
};

// Homepage "glimpse" — a curated subset; the full list lives on /services.
export const services: Service[] = [
  {
    title: "Ecommerce Management & CRO",
    description:
      "Your outsourced ecommerce team: day-to-day store management plus a monthly programme of research, A/B tests, redesigns, speed, SEO and email that grows revenue from the traffic you already have.",
    href: "/services/ecommerce-growth-cro",
    featured: true,
  },
  {
    title: "Shopify Development",
    description:
      "New Shopify and Shopify Plus stores, redesigns and migrations, designed around how your customers buy and built for speed and SEO from day one.",
    href: "/services/shopify-development",
    tag: "Shopify Plus",
  },
  {
    title: "Shopify Theme & App Development",
    description:
      "Custom theme sections, bundle and subscription builders, private and public Shopify apps, integrations and automation, built when the App Store can't do it.",
    href: "/services/shopify-app-development",
  },
]

// ------------------------------------------------------------------
//  Section 3 — Proud clients
// ------------------------------------------------------------------
export const clients: string[] = [
  "SeeTrue",
  "Collection Akhavan",
  "Die Schrothkur",
  "Notary Scheiber",
  "SEZ Group",
  "The Conscious Bar",
  "ForChics",
  "Glossier",
];

// ------------------------------------------------------------------
//  Section 4 — Stats
// ------------------------------------------------------------------
export const stats: { value: string; label: string }[] = [
  { value: "173+", label: "Stores Built" },
  { value: "8+", label: "Running Projects" },
  { value: "35+", label: "Returning Clients" },
  { value: "5", label: "Available Countries" },
];

// ------------------------------------------------------------------
//  Footer
// ------------------------------------------------------------------
export const footerColumns: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Work",
    links: [
      { label: "Our Works", href: "/work" },
      { label: "Services", href: "/services" },
      { label: "Shopify Themes", href: "/themes" },
      { label: "Shopify Apps", href: APPS_HUB_PATH },
    ],
  },
  {
    // Apps without a live page yet are left out until their page exists.
    heading: "Shopify Apps",
    links: [
      { label: "All apps", href: APPS_HUB_PATH },
      ...shopifyApps.flatMap((app): NavLink[] => {
        const link = appHref(app);
        return link ? [{ label: app.name, ...link }] : [];
      }),
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "How We Work", href: "/how-we-work" },
      { label: "Pricing", href: "/pricing" },
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/faq" },
      { label: "Blog", href: "/blog" },
    ],
  },
];

const PHONE = "+1 (234) 901-2506";
const PHONE_HREF = "tel:+12349012506";

/** `phone` is set on the office the number actually reaches. */
export type Office = {
  label: string;
  address: string;
  phone?: string;
  phoneHref?: string;
};

const offices: Office[] = [
  {
    label: "Bangladesh office",
    address: "24/A, Road 1, Mirpur DOHS, Dhaka - 1216",
  },
  {
    label: "US office",
    address: "6545 Market Ave N, Ste 100 Canton, OH 44721",
    phone: PHONE,
    phoneHref: PHONE_HREF,
  },
];

export const contact = { phone: PHONE, phoneHref: PHONE_HREF, offices };

export const EMAIL = "hello@cracktab.com";

// Pexels placeholder image helper (swap for real assets later).
export const pexels = (id: number, w = 900, h = 1100) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&dpr=1`;

// ------------------------------------------------------------------
//  Services — detailed content (7 service pages)
// ------------------------------------------------------------------
export type ServiceDetail = {
  slug: string;
  name: string;
  heading: string;
  /** SEO H1, shown as the small line above the big heading (the heading then renders as a <p>). */
  h1?: string;
  intro: string;
  whoFor: string;
  whyMatters: string;
  process: string[];
  bullets: string[];
  examples: string[]; // case-study slugs featured under "Example Work"
  /** Short card copy for the services overview. */
  summary?: string;
  /** What changes for the store, shown as the outcome strip. */
  outcomes?: string[];
  /** The former standalone services this one now covers, in detail. */
  capabilities?: { slug: string; title: string; body: string; items: string[] }[];
  faq?: Faq[];
};

/**
 * The original 15 service pages. Their content now lives inside the three
 * services below (as "capabilities"); their URLs redirect (next.config.ts).
 */
const legacyServices: ServiceDetail[] = [
  {
    slug: "shopify-development",
    name: "Shopify Development",
    heading: "Shopify Development Services",
    intro:
      "Need a Shopify store that actually sells? Our Shopify development services cover everything from ground-up Shopify store development to complex Shopify Plus development and Shopify ecommerce development. No templates, no shortcuts — just a store built to convert.",
    whoFor:
      "Brands launching a new Shopify store, or outgrowing a DIY theme and ready for something built around their actual catalog and traffic.",
    whyMatters:
      "A slow or generic store costs you sales before a visitor even sees your products. We build every store from scratch, custom coded around your brand and your customer's path to purchase, then tuned for speed on every device. Because we handle development end to end, you get one team accountable for the result instead of piecing together freelancers.",
    process: [
      "Discovery and technical scoping",
      "Custom design and build",
      "Testing and performance tuning before launch",
    ],
    bullets: [
      "Custom theme development",
      "Shopify Plus implementation",
      "Performance optimization",
      "Mobile-first responsive design",
      "Third-party integrations",
      "Payment gateway setup",
      "Inventory management",
      "Multi-currency support",
    ],
    examples: ["seetrue-glasses", "the-conscious-bar"],
  },
  {
    slug: "shopify-app-development",
    name: "Shopify App Development",
    heading: "Shopify App Development Services",
    intro:
      "Need functionality that off-the-shelf apps can't deliver? Our Shopify app development services and custom Shopify app development services cover Shopify application development, API integrations, and automation workflows — with solutions built around exactly how you operate.",
    whoFor:
      "Stores with a workflow or feature request that no existing app quite covers, often growing brands hitting the limits of off-the-shelf tools.",
    whyMatters:
      "Generic apps solve generic problems. When your workflow doesn't fit the Shopify App Store, a custom build closes that gap without forcing your business to change how it works. We test every app against your real store traffic before launch, so reliability isn't an afterthought.",
    process: [
      "Map the exact workflow",
      "Build and test against real store data",
      "Deploy with monitoring in place",
    ],
    bullets: [
      "Custom app development",
      "API integrations",
      "Webhook implementations",
      "Admin panel customization",
      "Third-party app setup",
      "Automation workflows",
      "Data synchronization",
      "Ongoing maintenance",
    ],
    examples: ["forchics", "sez-group"],
  },
  {
    slug: "shopify-store-migration",
    name: "Shopify Store Migration",
    heading: "Shopify Store Migration Services",
    intro:
      "Moving your store from another platform doesn't have to be stressful. We handle complete migrations to Shopify while preserving your products, customer data, SEO value, and store functionality — keeping downtime to a minimum.",
    whoFor:
      "Brands moving off WooCommerce, Magento, BigCommerce, Wix, or Squarespace — especially ones worried about losing SEO rankings or customer history in the switch.",
    whyMatters:
      "A rushed migration can quietly cost you years of SEO rankings and customer history. We map every product, redirect, and page before touching anything live, so nothing gets lost in the move and your search rankings carry over instead of resetting.",
    process: [
      "Full audit of the current site",
      "Mapped migration plan with redirects",
      "Staged move with post-launch testing",
    ],
    bullets: [
      "WooCommerce migration",
      "Magento migration",
      "BigCommerce migration",
      "Wix and Squarespace migration",
      "Product and customer migration",
      "SEO preservation",
      "Redirect implementation",
      "Post-migration testing",
    ],
    examples: ["collection-akhavan", "die-schrothkur"],
  },
  {
    slug: "custom-business-websites",
    name: "Custom Business Websites",
    heading: "Custom Business Websites",
    intro:
      "Some businesses need more than an online store. We design and build professional websites tailored to your business goals — from corporate websites to landing pages and service-based businesses.",
    whoFor:
      "Service businesses, agencies, and non-ecommerce brands that need a professional site built around leads and credibility rather than a shopping cart.",
    whyMatters:
      "Not every business runs on Shopify, and that's fine — the same principles that make a store convert also make a business website earn trust and generate leads. We build every site around what your visitors need to do next, whether that's booking a call, filling out a form, or learning who you are.",
    process: [
      "Discovery on your goals and audience",
      "Design and build",
      "Launch with performance and SEO checks",
    ],
    bullets: [
      "Custom website development",
      "CMS implementation",
      "Mobile-first design",
      "SEO-friendly structure",
      "Lead generation forms",
      "Performance optimization",
      "Integrations",
      "Ongoing support",
    ],
    examples: ["sez-group"],
  },
  {
    slug: "web-application-development",
    name: "Web Application Development",
    heading: "Web Application Development",
    intro:
      "When your business needs custom software, we build scalable web applications that improve operations, automate workflows, and deliver better experiences for your customers and team.",
    whoFor:
      "Businesses whose process has outgrown spreadsheets and off-the-shelf tools, and need something custom to manage bookings, clients, or internal operations.",
    whyMatters:
      "Off-the-shelf software eventually hits a wall — either it does too little or forces your team to work around it. A custom web application is built around your actual process, so it saves time instead of adding another tool to manage.",
    process: [
      "Map your workflow end to end",
      "Design the system architecture",
      "Build and test in stages before rollout",
    ],
    bullets: [
      "Custom web applications",
      "Client portals",
      "Admin dashboards",
      "Booking systems",
      "CRM development",
      "API integrations",
      "Database architecture",
      "Ongoing maintenance",
    ],
    examples: ["sez-group"],
  },
  {
    slug: "shopify-store-redesign",
    name: "Shopify Store Redesign",
    heading: "Shopify Store Redesign Services",
    intro:
      "If your store feels outdated or isn't converting the way it should, a redesign can make all the difference. We modernize Shopify stores with better user experiences, stronger branding, and layouts built around conversion.",
    whoFor:
      "Stores with steady traffic but underwhelming conversion, or a brand that's outgrown its original design.",
    whyMatters:
      "Traffic without conversion usually points to a design problem, not a marketing one. We start by identifying exactly where visitors are dropping off, then rebuild around fixing that — not just giving the store a new look.",
    process: [
      "Audit the current store and funnel",
      "Redesign around the drop-off points",
      "Test before full rollout",
    ],
    bullets: [
      "Store redesign strategy",
      "User experience improvements",
      "Modern visual design",
      "Navigation optimization",
      "Mobile optimization",
      "Theme upgrades",
      "Conversion-focused layouts",
      "Performance improvements",
    ],
    examples: ["die-schrothkur"],
  },
  {
    slug: "shopify-speed-optimization",
    name: "Shopify Speed Optimization",
    heading: "Shopify Speed Optimization Services",
    intro:
      "Every second counts. We optimize your Shopify store for faster load times, improved Core Web Vitals, and a smoother shopping experience that helps reduce bounce rates and increase conversions.",
    whoFor:
      "Stores with slow load times, high bounce rates, or a growing number of apps quietly weighing the site down.",
    whyMatters:
      "A one-second delay in load time is enough to lose a meaningful share of visitors before they see your products. We audit every app, script, and image dragging your store down, then fix what's actually slowing you down instead of guessing.",
    process: [
      "Full performance audit",
      "Fix the biggest bottlenecks first",
      "Retest and report on the improvement",
    ],
    bullets: [
      "Core Web Vitals optimization",
      "Code optimization",
      "Image optimization",
      "Script optimization",
      "App performance audit",
      "Lazy loading implementation",
      "Theme optimization",
      "Speed reporting",
    ],
    examples: ["seetrue-glasses"],
  },
  {
    slug: "shopify-conversion-audit",
    name: "Shopify Conversion Audit",
    heading: "Shopify Conversion Audit",
    intro:
      "Sometimes small changes create the biggest impact. We perform comprehensive audits of your Shopify store to uncover usability issues, friction points, and missed conversion opportunities before recommending a clear roadmap.",
    whoFor:
      "Stores getting traffic but not enough sales, and unsure exactly where visitors are dropping off.",
    whyMatters:
      "Most stores lose customers at a handful of predictable points, not everywhere at once. We look at your funnel, checkout, and mobile experience together, then hand you a prioritized list instead of a vague report full of generic advice.",
    process: [
      "Review funnel, checkout, and mobile experience",
      "Prioritize the fixes with the biggest impact",
      "Hand over a clear roadmap",
    ],
    bullets: [
      "UX audit",
      "Checkout analysis",
      "Funnel analysis",
      "Heatmap review",
      "Analytics review",
      "Mobile experience audit",
      "Prioritized recommendations",
      "Conversion roadmap",
    ],
    examples: ["forchics", "the-conscious-bar"],
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    heading: "UI/UX Design Services",
    intro:
      "Your Shopify store is only as strong as its design. As a UI/UX design services company, we combine user interface design and user experience design to craft intuitive, brand-aligned experiences that reduce drop-off and increase cart conversions.",
    whoFor:
      "Brands whose store looks dated, feels inconsistent, or simply wasn't designed around how customers actually shop.",
    whyMatters:
      "Good design isn't decoration — it's the difference between a visitor who buys and one who leaves confused. We start with how people actually shop your category, then build the visual system and layout around that behavior instead of a template.",
    process: [
      "Research how your customers shop",
      "Design wireframes and visuals",
      "Test key pages before final handoff",
    ],
    bullets: [
      "User experience research",
      "Conversion rate optimization",
      "Brand identity design",
      "Wireframing and prototyping",
      "A/B testing design",
      "Accessibility compliance",
      "Visual design systems",
      "Interactive animations",
    ],
    examples: ["seetrue-glasses", "collection-akhavan"],
  },
  {
    slug: "ecommerce-seo",
    name: "Ecommerce SEO",
    heading: "Ecommerce SEO Services",
    intro:
      "Generic SEO doesn't cut it for online stores. Our ecommerce SEO service builds around how people actually shop, covering SEO for ecommerce website growth, affordable ecommerce SEO, and Shopify ecommerce SEO specifically.",
    whoFor:
      "Stores that aren't showing up for the searches that actually lead to sales, or have never had a proper SEO strategy.",
    whyMatters:
      "Ranking for the wrong keywords brings visitors who were never going to buy. We research and target the searches that lead to purchases, then structure your site so Google can actually understand what each page sells.",
    process: [
      "Technical and keyword audit",
      "On-page and content fixes",
      "Ongoing tracking and monthly reporting",
    ],
    bullets: [
      "Technical SEO audit",
      "Keyword research and strategy",
      "On-page optimization",
      "Site speed optimization",
      "Schema markup",
      "Content optimization",
      "Local SEO setup",
      "Monthly reporting",
    ],
    examples: ["the-conscious-bar", "forchics"],
  },
  {
    slug: "ecommerce-growth-cro",
    name: "Ecommerce Growth & CRO",
    heading: "Ecommerce Growth and CRO",
    intro:
      "Once your store is live, growth becomes an ongoing process. Through continuous testing, customer insights, and data-driven optimization, we help Shopify stores increase conversion rates and get more value from every visitor.",
    whoFor:
      "Stores that are live and stable, but ready to treat growth as an ongoing process instead of a one-time launch.",
    whyMatters:
      "Most stores stop improving right after launch, which is exactly when the real gains are available. We treat every page as something to test rather than a finished product, so your store keeps getting better instead of staying static.",
    process: [
      "Audit current performance",
      "Build a testing roadmap",
      "Run and report on experiments monthly",
    ],
    bullets: [
      "Conversion audits",
      "Growth roadmap",
      "A/B and split testing",
      "Landing page optimization",
      "Customer journey optimization",
      "Cart abandonment optimization",
      "Revenue tracking",
      "Monthly performance reporting",
    ],
    examples: ["seetrue-glasses"],
  },
  {
    slug: "ecommerce-management",
    name: "Ecommerce Management",
    heading: "Ecommerce Management Services",
    intro:
      "Running an ecommerce business is a full-time job. Our ecommerce management service covers day-to-day ecommerce website management, ongoing maintenance, and complete store management — so you can focus on growing the business.",
    whoFor:
      "Founders and small teams who don't have the bandwidth to manage a store's day-to-day technical and marketing work themselves.",
    whyMatters:
      "Most store owners didn't start their business to become full-time Shopify admins. We become an extension of your team, handling the technical, marketing, and optimization work that keeps a store running smoothly — so nothing falls through the cracks while you focus on product.",
    process: [
      "Onboarding and audit",
      "Assign a dedicated manager",
      "Ongoing updates and monthly reporting",
    ],
    bullets: [
      "Dedicated project manager",
      "Theme customization",
      "Email marketing with Klaviyo",
      "UI/UX support",
      "Customer acquisition tracking",
      "A/B testing",
      "Store updates",
      "Performance monitoring",
    ],
    examples: ["the-conscious-bar", "sez-group"],
  },
  {
    slug: "branding-visual-identity",
    name: "Branding & Visual Identity",
    heading: "Branding and Visual Identity",
    intro:
      "A memorable brand builds trust long before someone becomes a customer. We create visual identities that communicate professionalism, consistency, and personality across every digital and physical touchpoint.",
    whoFor:
      "New brands needing an identity from scratch, or established ones whose branding feels inconsistent across channels.",
    whyMatters:
      "Inconsistent branding quietly erodes trust, even when customers can't say exactly why a brand feels off. We build a system, not just a logo, so your brand looks and feels the same whether someone finds you on Instagram, in an email, or on your store.",
    process: [
      "Discovery on your brand and audience",
      "Design the identity system",
      "Deliver guidelines for consistent use",
    ],
    bullets: [
      "Logo design",
      "Brand identity systems",
      "Brand guidelines",
      "Typography and color systems",
      "Marketing collateral",
      "Social media branding",
      "Packaging design",
      "Brand refresh",
    ],
    examples: ["collection-akhavan"],
  },
  {
    slug: "ai-business-automation",
    name: "AI & Business Automation",
    heading: "AI and Business Automation",
    intro:
      "Reduce manual work and streamline your operations with intelligent automation. We build AI-powered solutions and workflow automations that help businesses save time, improve efficiency, and scale faster.",
    whoFor:
      "Teams spending real hours a week on repetitive tasks that could run in the background instead.",
    whyMatters:
      "The busywork that eats up your team's day is usually the easiest thing to automate, once someone maps it out properly. We start by identifying where your team spends repetitive hours, then build automations and AI tools that quietly handle that work in the background.",
    process: [
      "Map the repetitive workflows",
      "Build and test the automation",
      "Monitor and refine after rollout",
    ],
    bullets: [
      "AI chatbots",
      "Workflow automation",
      "CRM automation",
      "Business process automation",
      "API integrations",
      "AI assistants",
      "Reporting dashboards",
      "Ongoing optimization",
    ],
    examples: ["sez-group"],
  },
];

// Our proven process
/** Build one merged service from the legacy pages it replaces. */
function fold(slugs: string[]): NonNullable<ServiceDetail["capabilities"]> {
  return slugs.map((slug) => {
    const s = legacyServices.find((x) => x.slug === slug);
    if (!s) throw new Error(`Unknown legacy service ${slug}`);
    return { slug, title: s.name, body: s.whyMatters, items: s.bullets };
  });
}

/** The three services Cracktab offers. */
export const serviceDetails: ServiceDetail[] = [
  {
    slug: "ecommerce-growth-cro",
    name: "Ecommerce Management & CRO",
    h1: "Shopify CRO Services and Ecommerce Management",
    heading: "One team that runs your store and makes it sell more.",
    summary:
      "Your outsourced ecommerce team. We run the store day to day and grow revenue from the traffic you already have: research, A/B tests, redesigns, speed, SEO, email and the operations behind them.",
    intro:
      "Every month we find where your Shopify store leaks revenue, design and code the fixes, test them against your real traffic, and handle the day-to-day operations so nothing slips while the store grows.",
    whoFor:
      "Live Shopify brands with steady traffic that want more revenue from the visitors they already pay for, and founders who need an experienced ecommerce manager without hiring a full in-house team.",
    whyMatters:
      "Most stores stop improving the day they launch. Ad costs rise, competitors copy your offer, and the product pages that worked last year quietly stop converting. A monthly programme of research, testing and store management keeps revenue per visitor climbing, and because research, design, development and analysis sit in one team, nothing gets lost between agencies.",
    process: [
      "Audit analytics, recordings, speed and the full funnel",
      "Prioritise a testing roadmap by revenue impact",
      "Design, build and A/B test every change",
      "Roll out winners, report monthly, repeat",
    ],
    bullets: [
      "Conversion audits",
      "A/B and split testing",
      "Landing page optimization",
      "Cart abandonment optimization",
      "Revenue tracking",
      "Monthly performance reporting",
      "Store operations",
      "Product and inventory management",
    ],
    outcomes: [
      "Higher conversion rate",
      "Bigger average order value",
      "More repeat purchases",
      "A faster, cleaner store",
      "One accountable team",
    ],
    capabilities: fold([
      "shopify-conversion-audit",
      "ecommerce-growth-cro",
      "shopify-store-redesign",
      "ui-ux-design",
      "shopify-speed-optimization",
      "ecommerce-seo",
      "ecommerce-management",
      "branding-visual-identity",
      "ai-business-automation",
    ]),
    faq: [
      {
        q: "What does an ecommerce manager from Cracktab actually do?",
        a: "We run the store the way an in-house ecommerce manager would: product and collection updates, promotions, apps and integrations, subscription and B2B setup, email flows and reporting, plus a monthly CRO programme that tests and ships improvements.",
      },
      {
        q: "How soon will we see results from CRO?",
        a: "The audit and first fixes usually land in the first month. A/B tests need enough traffic to reach a reliable result, which for most stores means two to four weeks per test.",
      },
      {
        q: "Do you need access to our analytics?",
        a: "Yes. We work from Shopify analytics, GA4 and session recordings so every change is tied to revenue, not opinions.",
      },
      {
        q: "Is there a long contract?",
        a: "No. We work month to month and you can cancel any time.",
      },
    ],
    examples: ["the-conscious-bar", "purishh", "forchics"],
  },
  {
    slug: "shopify-development",
    name: "Shopify Development",
    heading: "Shopify Development",
    summary:
      "New Shopify and Shopify Plus stores, redesigns and migrations, designed around how your customers buy and built for speed and SEO from day one.",
    intro:
      "Custom Shopify and Shopify Plus stores, redesigns and migrations. We design around how your customers buy, code a fast theme from scratch, move your data and rankings safely, and launch a store that is ready to convert from day one.",
    whoFor:
      "Brands launching on Shopify, moving from WooCommerce, Magento or BigCommerce, or outgrowing a template theme that no longer fits their catalogue and traffic.",
    whyMatters:
      "A slow or generic store loses sales before a visitor sees your products, and a careless migration can wipe out years of search traffic. We plan the structure, design every key page for conversion, build with clean code and handle redirects and SEO so the new store starts ahead of the old one.",
    process: [
      "Discovery, technical scoping and sitemap",
      "UX research, wireframes and visual design",
      "Custom build, data migration and integrations",
      "QA, speed tuning, SEO checks and launch",
    ],
    bullets: [
      "Custom theme development",
      "Shopify Plus implementation",
      "Mobile-first responsive design",
      "Third-party integrations",
      "Payment gateway setup",
      "Multi-currency support",
      "Performance optimization",
      "Inventory management",
    ],
    outcomes: [
      "A store built around your catalogue",
      "Fast on every device",
      "Rankings kept through migration",
      "Easy for your team to manage",
    ],
    capabilities: fold([
      "shopify-development",
      "shopify-store-migration",
      "shopify-store-redesign",
      "ui-ux-design",
      "ecommerce-seo",
    ]),
    faq: [
      {
        q: "How long does a new Shopify store take?",
        a: "Typically 4–8 weeks depending on complexity. Simple stores can take 2–3 weeks; large custom builds 10–12 weeks.",
      },
      {
        q: "Can you migrate our store without losing SEO?",
        a: "Yes. We map every URL to a 301 redirect, carry over meta data, and check Search Console after launch so rankings and traffic carry across.",
      },
      {
        q: "Do you build on Shopify Plus?",
        a: "Yes, including checkout extensibility, B2B, multiple markets and expansion stores.",
      },
      {
        q: "Will we be able to edit the store ourselves?",
        a: "Yes. Every section is built for the theme editor and we hand over with training and documentation.",
      },
    ],
    examples: ["seetrue-glasses", "collection-akhavan", "die-schrothkur"],
  },
  {
    slug: "shopify-app-development",
    name: "Shopify Theme & App Development",
    heading: "Shopify Theme & App Development",
    summary:
      "Custom theme sections, bundle and subscription builders, private and public Shopify apps, integrations and automation, built when the App Store can't do it.",
    intro:
      "When your theme or the App Store can't do what your store needs, we build it. Custom theme sections and features, bundle and gift builders, private and public Shopify apps, integrations with your other systems, and automation that removes manual work.",
    whoFor:
      "Stores with a feature, workflow or integration no existing app covers, and brands paying for five apps that a single custom build could replace.",
    whyMatters:
      "Every extra app adds scripts, monthly fees and another thing that can break. A custom section or app built for exactly how you sell is faster, cheaper over time and fits your brand. We build in-house and publish our own apps on the Shopify App Store, so we know the platform's limits and how to work within them.",
    process: [
      "Map the feature or workflow in detail",
      "Design the shopper and admin experience",
      "Build and test against your real store data",
      "Deploy, monitor and maintain",
    ],
    bullets: [
      "Custom app development",
      "Custom theme development",
      "API integrations",
      "Webhook implementations",
      "Admin panel customization",
      "Automation workflows",
      "Data synchronization",
      "Ongoing maintenance",
    ],
    outcomes: [
      "Features your competitors don't have",
      "Fewer apps and lower fees",
      "Faster pages",
      "Less manual work",
    ],
    capabilities: fold([
      "shopify-app-development",
      "custom-business-websites",
      "web-application-development",
    ]),
    faq: [
      {
        q: "Should we build a custom app or use one from the App Store?",
        a: "If an existing app does the job well, use it. We recommend custom work when apps slow the store down, can't match your workflow, or cost more over a year than building it once.",
      },
      {
        q: "Can you build bundle builders and subscription flows into our theme?",
        a: "Yes. Build-your-own-box flows, gift builders, subscription pickers and free-shipping bars are some of the features we build most often.",
      },
      {
        q: "Do you maintain the app after launch?",
        a: "Yes. We monitor, update for Shopify API changes and add features as your store grows.",
      },
    ],
    examples: ["forchics", "the-conscious-bar"],
  },
];

/** Old service URLs and the merged service that now covers them. */
export const legacyServiceRedirects: Record<string, string> = Object.fromEntries(
  serviceDetails.flatMap((s) =>
    (s.capabilities ?? [])
      .filter((c) => c.slug !== s.slug && !serviceDetails.some((x) => x.slug === c.slug))
      .map((c) => [c.slug, s.slug] as const),
  ),
);

export const processSteps: { no: string; title: string; description: string }[] =
  [
    {
      no: "01",
      title: "Discovery & Strategy",
      description:
        "We analyze your business goals, target audience, and competitive landscape to create a comprehensive strategy.",
    },
    {
      no: "02",
      title: "Design & Planning",
      description:
        "Our team creates detailed wireframes, mockups, and technical specifications for your approval.",
    },
    {
      no: "03",
      title: "Development & Testing",
      description:
        "We build using best practices, conduct thorough testing, and optimize for performance.",
    },
    {
      no: "04",
      title: "Launch & Support",
      description:
        "We handle the launch process and provide ongoing support to ensure continued success.",
    },
  ];

export const technologies: string[] = [
  "Shopify",
  "Shopify Plus",
  "Liquid",
  "React",
  "Node.js",
  "GraphQL",
  "REST APIs",
  "Klaviyo",
  "Mailchimp",
  "Google Analytics",
  "Facebook Pixel",
  "Stripe",
];

export type Faq = { q: string; a: string };

export const servicesFaq: Faq[] = [
  {
    q: "How long does it take to build a Shopify store?",
    a: "Typically 4–8 weeks depending on complexity. Simple stores can be completed in 2–3 weeks, while complex custom builds may take 10–12 weeks.",
  },
  {
    q: "Do you provide ongoing support after launch?",
    a: "Yes. We offer various support packages including monthly maintenance, updates, and technical support to keep your store running smoothly.",
  },
  {
    q: "Can you migrate my existing store to Shopify?",
    a: "Yes. We handle complete store migrations from platforms like WooCommerce, Magento, and BigCommerce with minimal downtime.",
  },
  {
    q: "What's included in your Shopify development service?",
    a: "Custom theme development, responsive design, payment setup, app integrations, SEO optimization, and training on store management.",
  },
];

export const generalFaq: Faq[] = [
  {
    q: "What services does Cracktab offer?",
    a: "Shopify store development, Shopify custom app development, UI/UX design, ecommerce SEO, ecommerce management, custom business websites, and ecommerce growth/CRO. See the Services page for full detail.",
  },
  {
    q: "Do you only work with Shopify stores?",
    a: "Shopify is our core specialty, but we also build custom business websites and web applications for brands that need more than a Shopify storefront.",
  },
  {
    q: "Do you work with clients outside the US?",
    a: "Yes. We have offices in the US and Bangladesh, and a growing client base across Europe.",
  },
  {
    q: "How do I get a quote?",
    a: "Fill out the contact form or book a free consultation call — whichever's easier for you.",
  },
  {
    q: "Do you offer ongoing support after launch?",
    a: "Yes, through our ecommerce management service and standalone maintenance packages.",
  },
];

// ------------------------------------------------------------------
//  Our Works
// ------------------------------------------------------------------
export type CaseStudy = {
  slug: string;
  name: string;
  teaser: string; // one-liner for the Work grid
  /** What Cracktab did for this store, shown as chips. */
  scope?: string[];
  /** Real numbers from the store's Shopify Analytics. The first one also shows on the Work grid. */
  stats?: { label: string; value: string; note?: string }[];
  /** Where and when the numbers come from. Required whenever stats are set. */
  statsSource?: string;
  /** Screen recording of the store's analytics, shown on the case study page. */
  video?: { src: string; poster: string; caption: string };
  review?: string;
  reviewer?: string;
  liveUrl: string; // real URL, or "" if not available yet
  brief: string;
  whatWeBuilt: string;
  features: string[];
  focusResult: string;
  img: string;
  placeholder?: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "the-conscious-bar",
    name: "The Conscious Bar",
    teaser: "Organic, date-sweetened chocolate bars on Shopify Plus, with B2B.",
    scope: ["Ecommerce management", "CRO", "Shopify Plus & B2B"],
    stats: [
      { label: "Conversion rate", value: "4.82%", note: "Oct 2026" },
      { label: "Average order value", value: "$86.15", note: "Oct 2026" },
      { label: "Sales in October", value: "$2.11M", note: "+11% vs September" },
      { label: "Sessions in October", value: "425.7K", note: "+13% vs September" },
      { label: "Orders in October", value: "23.6K", note: "+12% vs September" },
      { label: "Returning customer rate", value: "32.09%", note: "Oct 2026" },
      { label: "Sales, last 12 months", value: "$16.92M", note: "+234% year on year" },
      { label: "Average order value, last 12 months", value: "$73.92", note: "+16% year on year" },
    ],
    statsSource: "Shopify Analytics. Monthly figures: October 2026 vs September 2026. 12-month figures: Nov 2025 – Nov 2026 vs the year before. Cracktab manages the store month to month.",
    video: {
      src: "/cases/tcb-analytics.mp4",
      poster: "/cases/tcb-analytics-poster.jpg",
      caption: "Screen recording of The Conscious Bar's Shopify Analytics dashboard",
    },
    review:
      "They understood our brand from the first call. The store looks exactly how we imagined it — clean, honest, and built for people who care about what they buy.",
    reviewer: "Founder, The Conscious Bar",
    liveUrl: "https://theconsciousbar.co/",
    brief:
      "The Conscious Bar sells organic, vegan chocolate bars sweetened with dates, to shoppers and to wholesale buyers. On the product page four discount messages competed for attention, the headline price wasn't the price shoppers paid, add to bag sat 1,118px down, and the $35 order minimum only showed up in the cart.",
    whatWeBuilt:
      "We work on their Shopify Plus store, including the B2B setup, and redesigned the product page and cart drawer for conversion: the real price first, one auto-applied promo, a pack picker so every order clears the minimum, a sticky add to bag on mobile, and a single milestone bar for checkout and free shipping.",
    features: [
      "Real sale price shown first, no code to copy",
      "Benefit chips: no added sugar, organic, vegan",
      "Pack picker that clears the $35 minimum",
      "Sticky add to bag on mobile",
      "One milestone bar for checkout and free shipping",
      "One-tap flavour adds and a case-of-12 upgrade in the cart",
    ],
    focusResult:
      "Every change answers one question: what stops a shopper from checking out today? The store already converts 4.82% of sessions, so the product page and cart redesign shown on our homepage is about lifting order value and the share of shoppers who reach checkout. It is our proposal for the page and isn't live yet.",
    img: "/works/Theconsciousbar.png",
  },
  {
    slug: "purishh",
    name: "Pürishh",
    teaser: "Clean supplements brand with subscriptions, managed month to month.",
    scope: ["Ecommerce management", "CRO", "Subscriptions"],
    stats: [
      { label: "Total sales, last 12 months", value: "$835K", note: "+33% year on year" },
      { label: "Orders, last 12 months", value: "10.9K", note: "+40% year on year" },
      { label: "Returning customer rate", value: "51.57%", note: "+94% year on year" },
      { label: "Conversion rate", value: "3.81%", note: "Last 12 months" },
      { label: "Average order value", value: "$66.28", note: "+3% year on year" },
      { label: "Protein Powder sales", value: "$166.1K", note: "Up from $17.8K a year earlier" },
    ],
    statsSource: "Shopify Analytics, Nov 2025 – Oct 2026 compared with Nov 2024 – Oct 2025. Cracktab manages the store month to month.",
    video: {
      src: "/cases/purishh-analytics.mp4",
      poster: "/cases/purishh-analytics-poster.jpg",
      caption: "Screen recording of Pürishh's Shopify Analytics dashboard",
    },
    liveUrl: "https://purishh.com",
    brief:
      "Pürishh sells clean supplements: protein powder, electrolytes, creatine, vitamin D3 & K2, raw shilajit and raw honey. Most of their growth depends on shoppers coming back, so the store has to make subscribing, reordering and building a bundle easy.",
    whatWeBuilt:
      "We run the Shopify store month to month: theme work, product launches, landing pages for products like Vitamin D3 & K2 and Raw Shilajit, subscription and bundle offers, seasonal campaigns, and conversion fixes across product pages and the cart.",
    features: [
      "Month-to-month store management and theme work",
      "Product landing pages for key supplements",
      "Subscribe-and-save and build-your-box offers",
      "Product launches and seasonal campaigns",
      "Conversion fixes on product pages and the cart",
    ],
    focusResult:
      "Repeat customers drive this brand, so the work centres on subscriptions and reorders. Over the last 12 months the returning customer rate nearly doubled to 51.57%, orders grew 40% and total sales grew 33%.",
    img: "/works/purishh.jpg",
  },
  {
    slug: "luxe",
    name: "Luxe",
    teaser: "K-beauty and lash & brow care brand, product pages redesigned for conversion.",
    scope: ["CRO redesign"],
    liveUrl: "https://luxe-cosmetics.com",
    brief:
      "Luxe sells colour-changing K-beauty foundation, eyebrow lamination kits, lash serum, eye balm and primers to a large audience that mostly arrives from ads. Product pages had to explain each product faster and make it easier to buy the whole routine, not just one item.",
    whatWeBuilt:
      "A CRO redesign of the product page and cart: a set picker on the Eyebrow Lamination Kit, a benefit checklist and trust row next to the price, a sticky add to cart that carries the rating, and \u201ccomplete your routine\u201d cross-sells in the cart.",
    features: [
      "Set picker on the Eyebrow Lamination Kit",
      "Benefit checklist and trust row by the price",
      "Sticky add to cart with rating and reviews",
      "\u201cComplete your routine\u201d cross-sells in the cart",
      "Mobile-first product page layout",
    ],
    focusResult:
      "Every change targets one step between landing on a product and checking out. Performance numbers will be added once the client approves sharing them.",
    img: "/works/luxe.jpg",
  },
  {
    slug: "forchics",
    name: "ForChics",
    teaser: "Pheromone fragrance and beauty brand, redesigned for conversion.",
    scope: ["CRO redesign"],
    review:
      "Our old site didn't build trust fast enough. This one does. Customers can see the reviews, the guarantee, and the results before they even scroll.",
    reviewer: "Founder, ForChics",
    liveUrl: "https://forchics.com",
    brief:
      "ForChics sells pheromone fragrances, body oil and lash and brow care, and needed the store to feel as credible as the products are effective — trust was the real barrier to conversion, not product quality.",
    whatWeBuilt:
      "We restructured the catalog by customer concern instead of product type, added a visible money-back guarantee, and surfaced verified before-and-after reviews above the fold. Automated email flows now handle abandoned carts and post-purchase reviews without manual work.",
    features: [
      "Catalog organized by customer concern",
      "Visible money-back guarantee",
      "Verified before-and-after review gallery",
      "Automated abandoned-cart and review-request flows",
      "Above-the-fold trust signals",
    ],
    focusResult:
      "Every design decision came back to one question — does this make a first-time visitor trust us faster. Performance numbers will be added once the client approves sharing them.",
    img: "/works/forchics-home.jpg",
  },
  {
    slug: "seetrue-glasses",
    name: "SeeTrue Glasses",
    teaser: "Refined, international-ready eyewear store.",
    scope: ["Design", "Development", "SEO"],
    review:
      "Working with the team changed how customers experience our eyewear online. The site feels premium, loads fast, and our numbers show it.",
    reviewer: "Founder, SeeTrue Glasses",
    liveUrl: "https://seetrueglasses.com",
    brief:
      "SeeTrue came to us with a Shopify store that didn't match the quality of their eyewear. Product pages felt generic, browsing by style or material was clunky, and international customers had no clear way to shop in their own currency.",
    whatWeBuilt:
      "A refined Shopify Plus store with polished product photography, filtering by style, material, and price, and a multi-region, multi-currency setup for their growing international base. Checkout was shortened to match the premium, frictionless feel the brand needed.",
    features: [
      "Style, material, and price filtering",
      "Multi-region, multi-currency checkout",
      "Mobile-first responsive layout",
      "Shortened, frictionless checkout flow",
      "Trust badges and secure checkout messaging",
    ],
    focusResult:
      "We prioritized speed and clarity over decoration — a fast, easy-to-browse store still had to feel as elegant as the frames themselves. Performance numbers will be added once the client approves sharing them.",
    img: "/works/seetrue.webp",
  },
  {
    slug: "collection-akhavan",
    name: "Collection Akhavan",
    teaser: "A gallery-style store for handcrafted pieces.",
    scope: ["Design", "Development", "SEO"],
    review:
      "The new store finally does justice to the craftsmanship behind each piece. It feels like walking into the showroom.",
    reviewer: "Collection Akhavan",
    liveUrl: "",
    brief:
      "Collection Akhavan came to us with a catalog of handcrafted pieces that deserved more than a generic template — they needed a store that presented each item with the same care that goes into making it.",
    whatWeBuilt:
      "A Shopify store built around large-format imagery, short craftsmanship stories on every product page, and a simplified checkout that doesn't distract from browsing.",
    features: [
      "Large-format product photography",
      "Short craftsmanship story on every product page",
      "Simplified, distraction-free checkout",
      "Mobile-first gallery-style browsing",
      "Category structure built around collections",
    ],
    focusResult:
      "We treated every product page like a small gallery entry rather than a listing. Full performance numbers will be added once available.",
    img: "/works/collection-avakan.webp",
  },
  {
    slug: "die-schrothkur",
    name: "Die Schrothkur",
    teaser: "A calm, content-forward wellness store.",
    scope: ["Design", "Development", "SEO"],
    review:
      "The site finally feels as calming as what we offer. It was overdue.",
    reviewer: "Die Schrothkur",
    liveUrl: "",
    brief:
      "Die Schrothkur needed a Shopify store that communicated a wellness-first, trustworthy feel — one that could explain a less familiar treatment approach clearly to new visitors.",
    whatWeBuilt:
      "A calm, content-forward store with plain-language explanations built into the product and service pages, plus a straightforward booking or purchase flow.",
    features: [
      "Plain-language service explanations",
      "Combined booking and purchase flow",
      "Calm, content-forward visual design",
      "Clear pricing and process breakdowns",
      "Mobile-first layout for on-the-go visitors",
    ],
    focusResult:
      "Clarity mattered more than flash here — visitors needed to understand what they were buying within seconds. Full performance numbers will be added once available.",
    img: "/works/die-schrothkur.jpeg",
  },
  /* SEZ Group — hidden for now (re-enable when ready)
  {
    slug: "sez-group",
    name: "SEZ Group",
    teaser: "A large, varied catalog made simple to shop.",
    review:
      "They took a complicated catalog and made it simple to shop. Exactly what we needed.",
    reviewer: "SEZ Group",
    liveUrl: "",
    brief:
      "SEZ Group needed a Shopify store that could handle a wide, varied product catalog without overwhelming new visitors.",
    whatWeBuilt:
      "A clean category structure with smart filtering, so visitors can narrow down a large catalog quickly, plus navigation built around how customers actually search.",
    features: [
      "Smart filtering across a large catalog",
      "Simplified navigation built around search behavior",
      "Category-first browsing structure",
      "Fast search and product discovery",
      "Mobile-optimized catalog browsing",
    ],
    focusResult:
      "We focused on making a big catalog feel small and manageable from the customer's side. Full performance numbers will be added once available.",
    img: pexels(4481259, 900, 1100),
    placeholder: true,
  },
  */
];

// ------------------------------------------------------------------
//  Canonical origin
// ------------------------------------------------------------------

/**
 * One source of truth for absolute URLs — canonical tags, OG images, the
 * sitemap and the RSS feed all build off this. Overridable per environment so
 * preview deploys don't advertise the production origin as their canonical.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://cracktab.com";

/** Absolute URL for a site-relative path. */
export const absoluteUrl = (path: string) =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/**
 * The site-wide share image (app/opengraph-image.tsx), for pages that set
 * their own `openGraph`. Next.js replaces a parent's openGraph object rather
 * than merging it, so a page that defines openGraph without `images` loses
 * the file-based default and shares with no picture at all. Every blog post
 * without a cover, every category page and the apps hub were doing exactly
 * that.
 */
export const DEFAULT_SHARE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Cracktab — Shopify CRO Agency for DTC Brands",
};

// ------------------------------------------------------------------
//  Blog (seed content — the live posts come from the database)
// ------------------------------------------------------------------
export type BlogPost = {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  img: string;
};

export const blogPosts: BlogPost[] = [
  {
    title: "How we cut a Shopify store's load time by 60%",
    excerpt:
      "A build story on the performance work behind a Shopify Plus launch — what we measured, changed, and shipped.",
    category: "Performance",
    date: "Jul 2026",
    img: pexels(11035471, 900, 600),
  },
  {
    title: "Migrating from WooCommerce to Shopify without the downtime",
    excerpt:
      "Our checklist for a clean migration: data, redirects, SEO, and the things teams forget until launch day.",
    category: "Migration",
    date: "Jun 2026",
    img: pexels(230544, 900, 600),
  },
  {
    title: "CRO experiments that actually moved revenue",
    excerpt:
      "A behind-the-scenes look at the A/B tests that worked — and the ones that didn't — across our client stores.",
    category: "Growth",
    date: "Jun 2026",
    img: pexels(669615, 900, 600),
  },
  {
    title: "Designing product pages that convert",
    excerpt:
      "From hero to add-to-cart: the UX patterns we lean on when the goal is checkout, not just clicks.",
    category: "Design",
    date: "May 2026",
    img: pexels(196645, 900, 600),
  },
  {
    title: "When a custom Shopify app beats an off-the-shelf one",
    excerpt:
      "How to know it's time to build — and what a custom app actually costs to maintain.",
    category: "Development",
    date: "May 2026",
    img: pexels(160107, 900, 600),
  },
  {
    title: "Ecommerce SEO for stores, not blogs",
    excerpt:
      "Why generic SEO advice fails online stores, and the search intent that actually leads to a purchase.",
    category: "SEO",
    date: "Apr 2026",
    img: pexels(270637, 900, 600),
  },
];

export type Social = { label: string; href: string; icon: string };

export const socials: Social[] = [
  { label: "Facebook", href: "https://facebook.com/cracktabagency", icon: "facebook" },
  { label: "Instagram", href: "https://www.instagram.com/cracktab/", icon: "instagram" },
  { label: "LinkedIn", href: "https://linkedin.com/company/cracktab", icon: "linkedin" },
  { label: "Pinterest", href: "https://pinterest.com/cracktabagency", icon: "pinterest" },
  {
    label: "YouTube",
    href: "https://youtube.com/channel/UCNb4MhdV2wfhYcR6yvqU4wQ",
    icon: "youtube",
  },
];

// ------------------------------------------------------------------
//  Homepage — services overview, testimonials, process, FAQ
// ------------------------------------------------------------------

/** Short lead-in above the homepage service list. */
export const servicesIntro =
  "As a full-service Shopify design and development agency, we handle everything from custom store builds to ongoing growth support. Explore our services below, or view all to see the full picture.";

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
  brand: string;
  /** Headline results, shown as chips under the quote. */
  metrics: string[];
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Cracktab understood our values as a vegan, cruelty-free beauty brand and built a store that tells our story beautifully. Higher sales, happier customers, seamless shopping.",
    name: "Lena Roberts",
    title: "Head of Brand",
    brand: "ForChics",
    metrics: ["+200% conversion rate", "+240% revenue"],
  },
  {
    quote:
      "Cracktab turned our needs into a beautifully-optimized store that truly represents our mission. Stronger customer trust, a smoother experience, and a big jump in conversions. Couldn't have asked for a better partner.",
    name: "Lena Müller",
    title: "Founder",
    brand: "Femdisc",
    metrics: ["+200% conversion rate", "+240% revenue"],
  },
  {
    quote:
      "Cracktab completely understood what Lockeroom stands for — performance, recovery, simplicity — and built a store that delivers exactly that. Our conversion rate has doubled.",
    name: "James Carter",
    title: "Founder",
    brand: "Lockeroom",
    metrics: ["+180% conversion rate", "+220% revenue"],
  },
  {
    quote:
      "Cracktab built a stunning, high-performing store that truly represents our brand. Since launch, our conversion rate has doubled, and customer feedback has been fantastic.",
    name: "Emma Lawson",
    title: "Brand Director",
    brand: "The Conscious Bar",
    metrics: ["+150% conversion rate", "+280% revenue"],
  },
];

/**
 * Homepage process. Deliberately separate from `processSteps` (used on
 * /services) — this version is written for a first-time visitor.
 */
export const homeProcess: { no: string; title: string; description: string }[] = [
  {
    no: "01",
    title: "Discovery",
    description:
      "We start by understanding your brand, your current store (if you have one), and where things are breaking down. No generic templates — every recommendation is based on your actual goals and traffic.",
  },
  {
    no: "02",
    title: "Design",
    description:
      "We wireframe key pages and design a store that's built to convert, not just look good — mapping the user journey from landing page to checkout before a single line of code is written.",
  },
  {
    no: "03",
    title: "Development",
    description:
      "Our team builds your Shopify or Shopify Plus store from scratch, tuned for speed and scalability, with clean code that's easy to maintain and extend as you grow.",
  },
  {
    no: "04",
    title: "Launch & Growth",
    description:
      "We don't disappear after launch. From SEO to CRO to ongoing support, we stay involved to help your store keep performing as your traffic and catalog grow.",
  },
];

/** Homepage FAQ — buyer-intent questions, distinct from the fuller /faq list. */
export const homeFaq: Faq[] = [
  {
    q: "How long does a Shopify build take?",
    a: "Timelines vary by scope, but most custom Shopify stores take 4–8 weeks from kickoff to launch. Larger Shopify Plus builds or migrations can take longer — we'll give you a clear timeline after discovery.",
  },
  {
    q: "Do you work with Shopify Plus?",
    a: "Yes — we're a Shopify Plus Partner and regularly build and migrate stores on Plus for growing and enterprise brands.",
  },
  {
    q: "Can you migrate our existing store to Shopify?",
    a: "Yes, we handle migrations from platforms like WooCommerce, Magento, and BigCommerce, as well as Shopify-to-Shopify Plus upgrades, without losing SEO rankings or historical data.",
  },
  {
    q: "Do you offer ongoing support after launch?",
    a: "Yes — we offer ongoing support and growth services including SEO, CRO, and maintenance, so your store keeps improving after it goes live.",
  },
  {
    q: "What industries do you work with?",
    a: "We've built stores across beauty, wellness, fashion, food and beverage, and home goods, among others. Our approach is tailored to your brand rather than a one-size-fits-all template.",
  },
  {
    q: "Do you build custom Shopify apps too?",
    a: "Yes — if there's a workflow or feature the Shopify App Store can't handle, we design and develop custom apps that integrate directly with your store.",
  },
];
