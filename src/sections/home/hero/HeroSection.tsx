import FeaturedProductCarousel from "@/components/home/hero/FeaturedProductCarousel";
import HeroContent from "@/components/home/hero/HeroContent";
import { catalogProducts } from "@/data/products/catalog-products";
import styles from "@/styles/home/hero/hero.module.css";

const carouselProducts = catalogProducts.map(({ slug, name, image, description, features, category }) => ({
  slug, name, image, description, features, category,
}));

export default function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className="container-xl">
        <div className="row align-items-center gx-lg-5 gy-4">
          <div className="col-12 col-lg-6">
            <HeroContent />
          </div>
          <div className="col-12 col-lg-6">
            <FeaturedProductCarousel products={carouselProducts} />
          </div>
        </div>
      </div>
    </section>
  );
}
