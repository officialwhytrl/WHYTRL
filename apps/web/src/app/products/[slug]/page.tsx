import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { productBySlug, products } from "@/data/products";
import { ProductDetail } from "@/components/pages/Products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.en.summary,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} — WHYTRL`,
      description: product.en.summary,
      ...(product.logo ? { images: [product.logo] } : {}),
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
