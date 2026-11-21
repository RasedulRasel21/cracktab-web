import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogListing from "../../../components/BlogListing";
import {
  getAllCategories,
  getCategoryBySlug,
  getCategoryTree,
  getPosts,
} from "../../../lib/blog";
import { DEFAULT_SHARE_IMAGE } from "../../../lib/site";
import { truncate } from "../../../lib/text";

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  const categories = await getAllCategories();
  return categories.map((category) => ({ slug: category.slug }));
}

/**
 * Default intros for the categories that exist today, used as the meta
 * description and the line under the heading. Most categories were created
 * with no description, so their pages went out with a 36-character line like
 * "Posts from the Cracktab team on cro." and read as thin to Google.
 *
 * A description written in /admin still wins, unless it is under
 * MIN_DESCRIPTION characters, too short to describe the page.
 */
const CATEGORY_INTROS: Record<string, string> = {
  cro: "Shopify conversion rate optimization guides: why visitors don't buy, how to fix product pages, carts and checkout, and what to test first.",
  seo: "Shopify SEO guides for store owners: indexing problems, collection and product page SEO, metafields, structured data and AI search.",
  migration:
    "Moving to Shopify without losing traffic: redirect maps, SEO checks before launch, and what to do if rankings drop after a migration.",
  design:
    "Shopify store design that sells: mobile layouts, homepages, product pages and the small design choices that change conversion rates.",
  growth:
    "Growing a Shopify store from the traffic you already have: conversion, SEO, retention and the numbers worth tracking each month.",
  shopify:
    "Practical Shopify guides from an agency that has built and run 170+ stores: themes, apps, Shopify Plus, migrations and day-to-day fixes.",
  performance:
    "Shopify speed guides: Core Web Vitals, image weight, app scripts and theme code, and how each one affects sales on mobile.",
  apps: "Shopify apps compared and explained: when an app is the right fix, when custom code is better, and how apps affect store speed.",
  "studio-notes":
    "Notes from the Cracktab team on how we run Shopify CRO and store management projects: process, tools and lessons from client work.",
  marketing:
    "Shopify marketing guides: Google Merchant Center feeds, ads, analytics and tracking, and the paid channels that work for DTC brands.",
  automation:
    "Automating Shopify work: AI shopping channels, ChatGPT checkout, Shopify Flow and connected tools that save a store team hours.",
  development:
    "Building and maintaining Shopify stores: themes, custom code, apps, theme updates and technical audits, from our developers.",
};

const MIN_DESCRIPTION = 80;

function categoryIntro(category: { slug: string; name: string; description: string | null }) {
  if (category.description && category.description.length >= MIN_DESCRIPTION) {
    return category.description;
  }
  return (
    CATEGORY_INTROS[category.slug] ??
    category.description ??
    truncate(
      `Shopify guides on ${category.name.toLowerCase()} from the Cracktab team: what we test, build and fix on Shopify stores, and what moves revenue.`,
      160,
    )
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) return { title: "Category not found" };

  const description = categoryIntro(category);

  return {
    title: `${category.name} — Blog`,
    description,
    alternates: { canonical: `/blog/category/${category.slug}` },
    openGraph: {
      type: "website",
      title: `${category.name} — Cracktab Blog`,
      description,
      images: [DEFAULT_SHARE_IMAGE],
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const [{ posts, pageCount }, categories] = await Promise.all([
    // The whole subtree: a post filed under "Shopify / Migrations" belongs in
    // the "Shopify" archive too, or the parent looks emptier than it is.
    getPosts({ page: 1, categoryIds: category.subtreeIds }),
    getCategoryTree(),
  ]);

  // An archive with nothing in it is a dead end for a reader and thin content
  // for a crawler — 404 rather than publish an empty page with a canonical.
  if (posts.length === 0) notFound();

  return (
    <>
      <section className="relative overflow-hidden pb-14 pt-32 sm:pb-20 sm:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(60rem_28rem_at_20%_-10%,rgba(180,240,58,0.10),transparent_70%)]"
        />
        <div className="relative mx-auto w-full max-w-360 px-5 sm:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-muted"
          >
            <Link href="/blog" className="transition-colors hover:text-accent">
              Blog
            </Link>
            {category.ancestors.map((ancestor) => (
              <span key={ancestor.slug} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                <Link
                  href={`/blog/category/${ancestor.slug}`}
                  className="transition-colors hover:text-accent"
                >
                  {ancestor.name}
                </Link>
              </span>
            ))}
            <span aria-hidden="true">/</span>
            <span className="text-accent">{category.name}</span>
          </nav>

          <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.025em] text-white">
            {category.name}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {categoryIntro(category)}
          </p>
        </div>
      </section>

      <BlogListing
        posts={posts}
        categories={categories}
        activeSlug={slug}
        activeAncestors={category.ancestors.map((item) => item.slug)}
        page={1}
        pageCount={pageCount}
        basePath={`/blog/category/${slug}`}
      />
    </>
  );
}
