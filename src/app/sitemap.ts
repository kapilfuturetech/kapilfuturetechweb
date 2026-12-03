import type { MetadataRoute } from "next";
import { catalogProducts } from "@/data/products/catalog-products";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const { url } = site;
  if (!url) return [];

  const productPaths = catalogProducts.map(({ slug }) => `/products/${slug}`);
  return ["/", "/gallery", "/products", "/software", "/about-us", "/contact", ...productPaths].map((path) => ({ url: new URL(path, url).href }));
}
