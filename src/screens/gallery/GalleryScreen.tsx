"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { galleryImages } from "@/data/gallery/gallery-images";
import styles from "@/styles/gallery/gallery-grid/gallery-grid.module.css";

const categories = ["All photos", "Booth", "Demonstrations", "Team"] as const;
type Category = (typeof categories)[number];

export default function GalleryScreen() {
  const [category, setCategory] = useState<Category>("All photos");
  const [active, setActive] = useState<number | null>(null);
  const lightbox = useRef<HTMLDialogElement>(null);
  const visiblePhotos = category === "All photos" ? galleryImages : galleryImages.filter((photo) => photo.category === category);
  const selected = active === null ? undefined : visiblePhotos[active];

  function openPhoto(index: number) {
    setActive(index);
    lightbox.current?.showModal();
  }

  function move(offset: number) {
    setActive((index) => index === null ? null : (index + offset + visiblePhotos.length) % visiblePhotos.length);
  }

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className="container-xl">
          <h1>Gallery</h1>
          <p>See the KFT team, exhibition booth, and UAV avionics demonstrations from the expo.</p>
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
                setActive(null);
              }}
            >
              {option}
            </button>
          ))}
        </div>
        <ul className={styles.grid} aria-label={category}>
          {visiblePhotos.map((photo, index) => {
            const wide = category === "All photos" && (index === 0 || index === 3 || index === 7);
            return (
              <li key={photo.image} className={styles.tile} data-wide={wide || undefined}>
                <button type="button" onClick={() => openPhoto(index)} aria-label={`Enlarge ${photo.title}`}>
                  <span className={styles.media}>
                    <Image
                      src={photo.image}
                      alt=""
                      fill
                      sizes={`(max-width: 575px) 94vw, (max-width: 991px) 46vw, ${wide ? "780px" : "390px"}`}
                    />
                  </span>
                  <span className={styles.tileTitle}>{photo.title}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <dialog
        ref={lightbox}
        className={styles.lightbox}
        aria-labelledby="gallery-photo-title"
        onClose={() => setActive(null)}
        onKeyDown={(event) => {
          if (visiblePhotos.length < 2 || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }}
      >
        <button type="button" className={styles.close} aria-label="Close photo" onClick={() => lightbox.current?.close()}>×</button>
        {selected && (
          <figure aria-live="polite">
            <div className={styles.preview}>
              <Image src={selected.image} alt={selected.title} fill sizes="(max-width: 864px) 94vw, 864px" />
            </div>
            <figcaption className={styles.caption}>
              <h2 id="gallery-photo-title">{selected.title}</h2>
              <p>{selected.description}</p>
            </figcaption>
          </figure>
        )}
        {visiblePhotos.length > 1 && (
          <div className={styles.controls} role="group" aria-label="Browse photos">
            <button type="button" aria-label="Previous photo" onClick={() => move(-1)}>Previous</button>
            <button type="button" aria-label="Next photo" onClick={() => move(1)}>Next</button>
          </div>
        )}
      </dialog>
    </main>
  );
}
