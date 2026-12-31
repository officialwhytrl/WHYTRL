import { pageMetadata } from "@/lib/seo";
import { ProductsIndex } from "@/components/pages/Products";

export const metadata = pageMetadata({
  title: "Products",
  description: "The WHYTRL product family: Cyberlocked, FIDARAR AI, FIDARAR Business, WHYTRL Code and partner URDHO.",
  path: "/products",
});

export default function Page() {
  return <ProductsIndex />;
}
