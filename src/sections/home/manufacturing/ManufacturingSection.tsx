import Link from "next/link";
import GalleryStrip from "@/components/home/manufacturing/GalleryStrip";
import { galleryImages } from "@/data/gallery/gallery-images";
import styles from "@/styles/common/home-sections.module.css";

export default function ManufacturingSection() {
  return (
    <section id="gallery-preview" className={`${styles.section} ${styles.tinted}`} aria-labelledby="manufacturing-title">
      <div className="container-xl">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <header>
            <h2 id="manufacturing-title" className={styles.heading}>Gallery</h2>
          </header>
          <Link href="/gallery" className={styles.link}>Explore the gallery <span aria-hidden="true">→</span></Link>
        </div>
        <GalleryStrip images={galleryImages} />
      </div>
    </section>
  );
}
