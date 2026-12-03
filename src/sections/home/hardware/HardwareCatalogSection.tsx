import HardwareCard from "@/components/home/hardware/HardwareCard";
import { hardwareProducts } from "@/data/products/hardware-products";
import styles from "@/styles/home/catalog/catalog.module.css";

const combos = hardwareProducts.filter(({ slug }) => slug.endsWith("-combo"));
const components = hardwareProducts.filter(({ slug }) => !slug.endsWith("-combo"));

export default function HardwareCatalogSection() {
  return (
    <section id="hardware" className={styles.hardware} aria-labelledby="hardware-title">
      <header className={styles.sectionHeader}>
        <h2 id="hardware-title">Hardware</h2>
        <p>Explore flight controller combos and individual components for navigation, power monitoring, and aircraft status.</p>
      </header>
      <ul className={styles.featured} aria-label="Flight controller combos">
        {combos.map((product) => (
          <li key={product.slug}><HardwareCard product={product} featured /></li>
        ))}
      </ul>
      <ul className={styles.components} aria-label="Individual avionics components">
        {components.map((product) => (
          <li key={product.slug}><HardwareCard product={product} /></li>
        ))}
      </ul>
    </section>
  );
}
