import HardwareCatalogSection from "@/sections/home/hardware/HardwareCatalogSection";
import SoftwareCatalogSection from "@/sections/home/software/SoftwareCatalogSection";
import ReadyToFlySection from "@/sections/home/ready-to-fly/ReadyToFlySection";
import catalog from "@/styles/home/catalog/catalog.module.css";
import styles from "@/styles/common/home-sections.module.css";

export default function ProductCatalog() {
  return (
    <div id="products-hub" className={styles.section}>
      <div className="container-xl">
        <nav className={catalog.shortcuts} aria-label="Product categories">
          <a href="#hardware">Hardware <span aria-hidden="true">↓</span></a>
          <a href="#software">Software <span aria-hidden="true">↓</span></a>
        </nav>
        <div className="grid gap-9">
          <HardwareCatalogSection />
          <SoftwareCatalogSection />
        </div>
        <ReadyToFlySection />
      </div>
    </div>
  );
}
