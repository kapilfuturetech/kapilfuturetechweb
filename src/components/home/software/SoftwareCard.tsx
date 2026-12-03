import ProductCard from "@/components/home/catalog/ProductCard";

type SoftwareCardProps = { slug: string; title: string; description: string; image: string };

export default function SoftwareCard({ title, ...product }: SoftwareCardProps) {
  return <ProductCard {...product} name={title} category="software" />;
}
