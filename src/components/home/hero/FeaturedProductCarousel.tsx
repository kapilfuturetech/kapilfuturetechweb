"use client";

import Image from "next/image";
import Link from "next/link";
import { useCarouselRotation } from "@/hooks/use-carousel-rotation";
import styles from "@/styles/home/hero/hero.module.css";

type FeaturedProduct = {
  name: string;
  slug: string;
  category: string;
  image: string;
  description: string;
  features: readonly string[];
};

export default function FeaturedProductCarousel({ products }: { products: readonly FeaturedProduct[] }) {
  const { carousel, active, setActive, move, canRotate, rotating, toggleRotation } = useCarouselRotation(products.length, 6000);

  return (
    <section ref={carousel} id="featured-products" className={styles.carousel} aria-label="Featured products">
      <div className={styles.slides} aria-live={rotating ? "off" : "polite"} aria-atomic="true">
        {products.map((product, index) => (
          <article key={product.slug} className={styles.card} inert={index !== active}>
            <div className={styles.cardHeader}>
              <span>Featured hardware</span>
              <span>{product.category}</span>
            </div>
            <div className={styles.productImage} data-product={product.slug}>
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 991px) 92vw, (max-width: 1199px) 44vw, 500px"
                loading={index === 0 ? "eager" : "lazy"}
              />
            </div>
            <div className={styles.productCopy}>
              <h2>{product.name}</h2>
              <p>{product.description}</p>
              <ul className={styles.features}>
                {product.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              <Link href={`/products/${product.slug}`} className={styles.productLink}>
                View Product <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <div className={styles.dots} role="group" aria-label="Choose a product">
          {products.map(({ slug, name }, index) => (
            <button
              key={slug}
              type="button"
              aria-label={name}
              aria-pressed={index === active}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
        <div className={styles.arrows} role="group" aria-label="Browse products">
          {canRotate && (
            <button
              type="button"
              className={styles.rotationControl}
              aria-label={rotating ? "Pause product slides" : "Play product slides"}
              onClick={toggleRotation}
            >
              <span aria-hidden="true">{rotating ? "Ⅱ" : "▶"}</span>
            </button>
          )}
          <button type="button" aria-label="Previous product" onClick={() => move(-1)}>
            <span aria-hidden="true">‹</span>
          </button>
          <button type="button" aria-label="Next product" onClick={() => move(1)}>
            <span aria-hidden="true">›</span>
          </button>
        </div>
      </div>
    </section>
  );
}
