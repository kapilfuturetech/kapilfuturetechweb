import SoftwareCard from "@/components/home/software/SoftwareCard";
import { softwareProducts } from "@/data/products/software-products";
import styles from "@/styles/home/catalog/catalog.module.css";

export default function SoftwareCatalogSection() {
  return (
    <section id="software" className={styles.software} aria-labelledby="software-title">
      <header className={styles.sectionHeader}>
        <h2 id="software-title">Software</h2>
        <p>Plan missions, configure flight controllers, and manage fleets with KFT software.</p>
      </header>
      <ul className={styles.softwareGrid} aria-label="Software products">
        {softwareProducts.map((product) => (
          <li key={product.slug}><SoftwareCard {...product} /></li>
        ))}
      </ul>
    </section>
  );
}
