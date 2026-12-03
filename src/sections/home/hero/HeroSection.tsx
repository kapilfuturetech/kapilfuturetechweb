import FeaturedProductCarousel from "@/components/home/hero/FeaturedProductCarousel";
import HeroContent from "@/components/home/hero/HeroContent";
import { hardwareProducts } from "@/data/products/hardware-products";
import styles from "@/styles/home/hero/hero.module.css";

const featuredCategories: Partial<Record<string, string>> = {
  "agri-v7-combo": "Agriculture",
  "fc-v7-combo": "Flight controller",
  "gps-rtk": "Navigation",
};

const featuredProducts = hardwareProducts.flatMap(({ slug, name, image, description, features }) => {
  const category = featuredCategories[slug];
  return category ? [{ slug, name, image, description, features, category }] : [];
});

export default function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className="container-xl">
        <div className="row align-items-center gx-lg-5 gy-4">
          <div className="col-12 col-lg-6">
            <HeroContent />
          </div>
          <div className="col-12 col-lg-6">
            <FeaturedProductCarousel products={featuredProducts} />
          </div>
        </div>
      </div>
    </section>
  );
}
