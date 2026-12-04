"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { galleryImages } from "@/data/gallery/gallery-images";
import styles from "@/styles/gallery/gallery-grid/gallery-grid.module.css";

export default function GalleryScreen() {
  const [active, setActive] = useState<number | null>(null);
  const lightbox = useRef<HTMLDialogElement>(null);
  const selected = active === null ? undefined : galleryImages[active];

  function openPhoto(index: number) {
    setActive(index);
    lightbox.current?.showModal();
  }

  function move(offset: number) {
    setActive((index) => index === null ? null : (index + offset + galleryImages.length) % galleryImages.length);
  }

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className="container-xl">
          <h1>Gallery</h1>
          <p>See the KFT team, booth, visitors, and avionics demonstrations at the expo.</p>
        </div>
      </header>
      <div className={`container-xl ${styles.content}`}>
        <ul className={styles.grid} aria-label="Gallery photos">
          {galleryImages.map((photo, index) => {
            const wide = index === 0 || index === 3 || index === 10;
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
          if (galleryImages.length < 2 || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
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
        {galleryImages.length > 1 && (
          <div className={styles.controls} role="group" aria-label="Browse photos">
            <button type="button" aria-label="Previous photo" onClick={() => move(-1)}>Previous</button>
            <button type="button" aria-label="Next photo" onClick={() => move(1)}>Next</button>
          </div>
        )}
      </dialog>
    </main>
  );
}
