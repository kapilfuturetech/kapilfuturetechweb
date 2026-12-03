import type { Metadata } from "next";
import { Suspense } from "react";
import { productMetadata } from "@/config/seo";
import { catalogProducts } from "@/data/products/catalog-products";
import ProductDetailsScreen from "@/screens/products/ProductDetailsScreen";

type ProductPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return catalogProducts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = catalogProducts.find((item) => item.slug === slug);
  if (!product) return {};

  return productMetadata[slug] ?? {
    title: `${product.name} | Kapil Future Tech`,
    description: product.description,
  };
}

async function ProductPageContent({ params }: ProductPageProps) {
  const { slug } = await params;
  return <ProductDetailsScreen slug={slug} />;
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<main className="container-xl flex-1 py-8">Loading product…</main>}>
      <ProductPageContent params={params} />
    </Suspense>
  );
}
