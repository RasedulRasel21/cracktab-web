import type { Metadata } from "next";
import PageHeader from "../components/PageHeader";
import BlogListing from "../components/BlogListing";
import { getCategoryTree, getPosts } from "../lib/blog";

export const metadata: Metadata = {
  title: "Shopify CRO & Ecommerce Blog",
  description:
    "Practical Shopify CRO, development and ecommerce growth notes from the Cracktab team: what we test, what we build and what moves revenue.",
  alternates: { canonical: "/blog" },
};

/**
 * Cached and refreshed hourly. Publishing from /admin calls revalidatePath, so
 * a new post appears immediately rather than waiting out the hour — without
 * putting a query on the shared droplet for every visitor.
 */
export const revalidate = 3600;

export default async function BlogPage() {
  const [{ posts, pageCount }, categories] = await Promise.all([
    getPosts({ page: 1 }),
    getCategoryTree(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title={
          <>
            Shopify CRO &amp; ecommerce <span className="text-accent">blog.</span>
          </>
        }
        subtitle="What we test, build and fix on Shopify stores: conversion rate optimization, speed, SEO, migrations and development, from the Cracktab team."
      />

      <BlogListing
        posts={posts}
        categories={categories}
        activeSlug={null}
        page={1}
        pageCount={pageCount}
        basePath="/blog"
      />
    </>
  );
}
