import ProductCard from "@/components/home/catalog/ProductCard";
import type { hardwareProducts } from "@/data/products/hardware-products";

export default function HardwareCard({ product, featured = false }: { product: (typeof hardwareProducts)[number]; featured?: boolean }) {
  return <ProductCard {...product} category="hardware" featured={featured} />;
}
