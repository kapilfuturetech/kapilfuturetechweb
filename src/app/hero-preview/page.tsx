import type { Metadata } from "next";
import HeroContent from "@/components/home/hero/HeroContent";
import { catalogProducts } from "@/data/products/catalog-products";
import styles from "@/styles/home/hero/hero.module.css";
import SlidingProductCarousel from "./SlidingProductCarousel";

export const metadata: Metadata = {
  title: "Hero Carousel Preview",
  robots: { index: false, follow: false },
};

const carouselProducts = catalogProducts.map(({ slug, name, image, description, features, category }) => ({
  slug, name, image, description, features, category,
}));

export default function HeroPreviewPage() {
  return (
    <main className={styles.hero} aria-labelledby="hero-title">
      <div className="container-xl">
        <div className="row align-items-center gx-lg-5 gy-4">
          <div className="col-12 col-lg-6">
            <HeroContent />
          </div>
          <div className="col-12 col-lg-6">
            <SlidingProductCarousel products={carouselProducts} />
          </div>
        </div>
      </div>
    </main>
  );
}
