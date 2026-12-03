import { galleryImages } from "@/data/gallery/gallery-images";
import { hardwareProducts } from "@/data/products/hardware-products";
import { softwareProducts } from "@/data/products/software-products";
import styles from "@/styles/home/hero/hero.module.css";

const stats = [
  { label: "Hardware products", value: hardwareProducts.length },
  { label: "Software products", value: softwareProducts.length },
  { label: "Gallery items", value: galleryImages.length },
];

export default function HeroStats() {
  return (
    <dl className={`mt-7 grid grid-cols-3 gap-2.5 ${styles.stats}`}>
      {stats.map(({ label, value }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
