"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { galleryImages } from "@/data/gallery/gallery-images";
import styles from "@/styles/gallery/gallery-grid/gallery-grid.module.css";

const midpoint = Math.ceil(galleryImages.length / 2);
const photoRows = [galleryImages.slice(0, midpoint), galleryImages.slice(midpoint)] as const;

function GalleryRow({ row, direction, paused, onOpen }: {
  row: 0 | 1;
  direction: -1 | 1;
  paused: boolean;
  onOpen: (index: number) => void;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const repeatStart = useRef<HTMLLIElement>(null);
  const resumeAt = useRef(0);
  const photos = photoRows[row];
  const offset = row === 0 ? 0 : photoRows[0].length;

  useEffect(() => {
    const scroller = viewport.current;
    const repeat = repeatStart.current;
    if (paused || !scroller || !repeat) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canHover = window.matchMedia("(hover: hover)");
    let frame = 0;
    let previousTime = 0;
    let remainder = 0;

    function animate(time: number) {
      const elapsed = previousTime ? Math.min(time - previousTime, 50) : 0;
      previousTime = time;
      if (scroller && repeat && time >= resumeAt.current && !reducedMotion.matches &&
          !scroller.matches(":focus-within") && !(canHover.matches && scroller.matches(":hover"))) {
        const loopWidth = repeat.offsetLeft;
        if (loopWidth > scroller.clientWidth) {
          remainder += elapsed * .025;
          const step = Math.floor(remainder);
          remainder -= step;
          if (step) scroller.scrollLeft = (scroller.scrollLeft + direction * step + loopWidth) % loopWidth;
        }
      }
      frame = window.requestAnimationFrame(animate);
    }

    frame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frame);
  }, [direction, paused]);

  return (
    <div
      ref={viewport}
      className={styles.viewport}
      role="region"
      aria-label={row === 0 ? "First row of gallery photos" : "Second row of gallery photos"}
      onTouchStart={() => { resumeAt.current = Infinity; }}
      onTouchEnd={({ touches }) => { if (!touches.length) resumeAt.current = performance.now() + 1500; }}
      onTouchCancel={() => { resumeAt.current = performance.now() + 1500; }}
    >
      <ul className={styles.strip}>
        {[...photos, ...photos].map((photo, index) => {
          const repeated = index >= photos.length;
          return (
            <li
              key={`${photo.image}-${repeated}`}
              className={repeated ? styles.repeat : undefined}
              aria-hidden={repeated || undefined}
              ref={index === photos.length ? repeatStart : undefined}
            >
              <button
                type="button"
                onClick={() => onOpen(offset + index % photos.length)}
                aria-label={`Enlarge ${photo.title}`}
                tabIndex={repeated ? -1 : undefined}
              >
                <Image src={photo.image} alt="" fill sizes="(max-width: 560px) 42vw, 240px" />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function GalleryScreen() {
  const [active, setActive] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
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
        <button type="button" className={styles.motionToggle} onClick={() => setPaused((value) => !value)}>
          {paused ? "Resume scrolling" : "Pause scrolling"}
        </button>
        <div className={styles.rows}>
          <GalleryRow row={0} direction={-1} paused={paused || active !== null} onOpen={openPhoto} />
          <GalleryRow row={1} direction={1} paused={paused || active !== null} onOpen={openPhoto} />
        </div>
      </div>
      <dialog
        ref={lightbox}
        className={styles.lightbox}
        aria-label="Gallery photo viewer"
        onClose={() => setActive(null)}
        onKeyDown={(event) => {
          if (galleryImages.length < 2 || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }}
      >
        <button type="button" className={styles.close} aria-label="Close photo" onClick={() => lightbox.current?.close()}>×</button>
        {selected && (
          <div className={styles.preview} aria-live="polite">
            <Image src={selected.image} alt={selected.description} fill sizes="(max-width: 864px) 94vw, 864px" />
          </div>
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
