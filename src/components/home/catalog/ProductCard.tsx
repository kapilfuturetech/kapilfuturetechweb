import Image from "next/image";
import Link from "next/link";
import styles from "@/styles/home/catalog/product-card.module.css";

type ProductCardProps = {
  slug: string;
  name: string;
  description: string;
  image: string;
  category: "hardware" | "software";
  featured?: boolean;
  features?: readonly string[];
};

export default function ProductCard({ slug, name, description, image, category, featured = false, features }: ProductCardProps) {
  const software = category === "software";
  const desktopImageWidth = software ? "260px" : featured ? "560px" : "370px";

  return (
    <article className={styles.card} data-category={category} data-featured={featured || undefined}>
      <div className={styles.media}>
        <Image
          src={image}
          alt={software ? `${name} interface preview` : name}
          fill
          unoptimized={software && !image.startsWith("/")}
          sizes={`(max-width: 575px) 90vw, (max-width: 991px) 45vw, ${desktopImageWidth}`}
        />
      </div>
      <div className={styles.body}>
        <h3>{name}</h3>
        <p>{description}</p>
        {features && features.length > 0 && (
          <ul className={styles.features} aria-label="Features">
            {features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
        )}
        <Link className={styles.details} href={`/products/${slug}`} aria-label={`View details for ${name}`}>
          View details <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
