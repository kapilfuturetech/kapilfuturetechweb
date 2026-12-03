import { pageMetadata } from "@/config/seo";
import ProductCatalog from "@/components/home/catalog/ProductCatalog";

export const metadata = pageMetadata.hardware;

export default function ProductsPage() {
  return <main className="flex-1"><ProductCatalog /></main>;
}
