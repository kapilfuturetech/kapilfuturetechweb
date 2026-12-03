import Link from "next/link";
import GalleryStrip from "@/components/home/manufacturing/GalleryStrip";
import { galleryImages } from "@/data/gallery/gallery-images";
import styles from "@/styles/common/home-sections.module.css";

const previewImages = [
  ...galleryImages,
  { title: "AGRI-V7 Combo", description: "Agricultural flight controller kit", image: "/images/home/hero/agriv7.png" },
  { title: "FC-V7 Combo", description: "Flight controller and avionics accessories", image: "/images/home/hero/fcv7.jpeg" },
  { title: "KFT GPS", description: "DroneCAN navigation module", image: "/images/home/hardware/gps.png" },
];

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
        <GalleryStrip images={previewImages} />
      </div>
    </section>
  );
}
