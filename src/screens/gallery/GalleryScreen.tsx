"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { galleryImages } from "@/data/gallery/gallery-images";
import { hardwareProducts } from "@/data/products/hardware-products";
import styles from "@/styles/gallery/gallery-grid/gallery-grid.module.css";

const categories = ["All photos", "Avionics", "Lab", "Field"] as const;
type Category = (typeof categories)[number];

const productPhotos = hardwareProducts
  .filter(({ slug }) => ["agri-v7-combo", "fc-v7-combo", "gps-rtk", "current-sensor", "led"].includes(slug))
  .map(({ name, description, image }) => ({ title: name, description, image, category: "Avionics" as const }));

const photos = [
  ...productPhotos,
  ...galleryImages.map((photo) => ({
    ...photo,
    category: photo.title === "Autonomous Field Spray Evaluation" ? "Field" as const : "Lab" as const,
  })),
];

export default function GalleryScreen() {
  const [category, setCategory] = useState<Category>("All photos");
  const [active, setActive] = useState(0);
  const lightbox = useRef<HTMLDialogElement>(null);
  const visiblePhotos = category === "All photos" ? photos : photos.filter((photo) => photo.category === category);
  const selected = visiblePhotos[active];

  function openPhoto(index: number) {
    setActive(index);
    lightbox.current?.showModal();
  }

  function move(offset: number) {
    setActive((index) => (index + offset + visiblePhotos.length) % visiblePhotos.length);
  }

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className="container-xl">
          <h1>Gallery</h1>
          <p>Explore KFT avionics, lab work, and field testing.</p>
        </div>
      </header>
      <div className={`container-xl ${styles.content}`}>
        <div className={styles.filter} role="group" aria-label="Filter gallery photos">
          {categories.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={category === option}
              onClick={() => {
                setCategory(option);
                setActive(0);
              }}
            >
              {option}
            </button>
          ))}
        </div>
        <ul className={styles.grid} aria-label={category}>
          {visiblePhotos.map((photo, index) => (
            <li key={photo.title} className={styles.tile} data-category={photo.category}>
              <button type="button" onClick={() => openPhoto(index)} aria-label={`Enlarge ${photo.title}`}>
                <span className={styles.media}>
                  <Image
                    src={photo.image}
                    alt=""
                    fill
                    unoptimized={photo.category !== "Avionics"}
                    sizes={index === 0 ? "(max-width: 767px) 92vw, 760px" : "(max-width: 575px) 92vw, (max-width: 991px) 45vw, 380px"}
                  />
                  <span className={styles.enlarge} aria-hidden="true">↗</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <dialog
        ref={lightbox}
        className={styles.lightbox}
        aria-labelledby="gallery-photo-title"
        onKeyDown={(event) => {
          if (visiblePhotos.length < 2 || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }}
      >
        <button type="button" className={styles.close} aria-label="Close photo" onClick={() => lightbox.current?.close()}>×</button>
        <figure aria-live="polite">
          <div className={styles.preview} data-category={selected.category}>
            <Image src={selected.image} alt={selected.title} fill unoptimized={selected.category !== "Avionics"} sizes="(max-width: 800px) 90vw, 800px" />
          </div>
          <figcaption className={styles.caption}>
            <h2 id="gallery-photo-title">{selected.title}</h2>
            <p>{selected.description}</p>
          </figcaption>
        </figure>
        {visiblePhotos.length > 1 && (
          <div className={styles.controls} role="group" aria-label="Browse photos">
            <button type="button" aria-label="Previous photo" onClick={() => move(-1)}>←</button>
            <button type="button" aria-label="Next photo" onClick={() => move(1)}>→</button>
          </div>
        )}
      </dialog>
    </main>
  );
}
