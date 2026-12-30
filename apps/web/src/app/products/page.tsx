import type { Metadata } from "next";
import { ProductsIndex } from "@/components/pages/Products";

export const metadata: Metadata = {
  title: "Products",
  description: "The WHYTRL product family: Cyberlocked, FIDARAR AI, FIDARAR Business, WHYTRL Code and partner URDHO.",
  alternates: { canonical: "/products" },
  openGraph: { title: "Products — WHYTRL", description: "The WHYTRL product family: Cyberlocked, FIDARAR AI, FIDARAR Business, WHYTRL Code and partner URDHO." },
};

export default function Page() {
  return <ProductsIndex />;
}
