import type { ProductDetails } from "@/types/product.types";
import { hardwareProducts } from "./hardware-products";
import { productDetails } from "./product-specifications";
import { softwareProducts } from "./software-products";

type CatalogProduct = ProductDetails & {
  slug: string;
  name: string;
  image: string;
  detailImage?: string;
  description: string;
  features: readonly string[];
  category: "hardware" | "software";
};

export const catalogProducts: CatalogProduct[] = [
  ...hardwareProducts.map((product) => ({
    ...productDetails[product.slug],
    ...product,
    category: "hardware" as const,
  })),
  ...softwareProducts.map(({ title, ...product }) => ({
    ...product,
    name: title,
    features: [],
    category: "software" as const,
  })),
];
