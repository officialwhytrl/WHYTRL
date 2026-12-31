import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { productBySlug, products } from "@/data/products";
import { ProductDetail } from "@/components/pages/Products";
import { pageMetadata } from "@/lib/seo";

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
  return pageMetadata({
    title: product.name,
    description: product.en.summary,
    path: `/products/${product.slug}`,
    // Product logo when one exists; WHYTRL logo fallback otherwise
    // (FIDARAR AI / FIDARAR Business / WHYTRL Code have no logo yet).
    ...(product.logo
      ? { image: product.logo, imageAlt: product.logoAlt ?? `${product.name} logo` }
      : {}),
  });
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
