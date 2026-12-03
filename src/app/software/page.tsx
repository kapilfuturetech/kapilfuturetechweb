import { pageMetadata } from "@/config/seo";
import SoftwareCatalogSection from "@/sections/home/software/SoftwareCatalogSection";
import styles from "@/styles/common/home-sections.module.css";

export const metadata = pageMetadata.software;

export default function SoftwarePage() {
  return (
    <main className={`flex-1 ${styles.section}`}>
      <div className="container-xl">
        <header className="mb-7">
          <h1 className={styles.heading}>KFT Software Products</h1>
          <p className={styles.intro}>Explore ground control, flight controller configuration, and fleet management software.</p>
        </header>
        <SoftwareCatalogSection />
      </div>
    </main>
  );
}
