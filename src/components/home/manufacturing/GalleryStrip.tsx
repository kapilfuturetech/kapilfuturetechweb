"use client";

import { useEffect, useRef, useState } from "react";
import GalleryPreviewCard from "@/components/home/manufacturing/GalleryPreviewCard";
import styles from "@/styles/home/manufacturing/manufacturing.module.css";

type GalleryImage = { title: string; description: string; image: string };

function GalleryRow({ images, direction, label, paused }: {
  images: readonly GalleryImage[];
  direction: -1 | 1;
  label: string;
  paused: boolean;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const repeatStart = useRef<HTMLLIElement>(null);
  const resumeAt = useRef(0);

  useEffect(() => {
    const scroller = viewport.current;
    const repeat = repeatStart.current;
    if (paused || !scroller || !repeat) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canHover = window.matchMedia("(hover: hover)");
    let frame = 0;
    let lastTime: number | undefined;
    let remainder = 0;

    const move = (time: number) => {
      const elapsed = lastTime === undefined ? 0 : Math.min(time - lastTime, 50);
      lastTime = time;

      if (time >= resumeAt.current && !reducedMotion.matches && !scroller.matches(":focus-within") &&
          !(canHover.matches && scroller.matches(":hover"))) {
        const loopWidth = repeat.offsetLeft;
        if (loopWidth > scroller.clientWidth) {
          remainder += elapsed * .025;
          const step = Math.floor(remainder);
          remainder -= step;
          if (step) scroller.scrollLeft = (scroller.scrollLeft + direction * step + loopWidth) % loopWidth;
        }
      }
      frame = window.requestAnimationFrame(move);
    };

    frame = window.requestAnimationFrame(move);
    return () => window.cancelAnimationFrame(frame);
  }, [direction, paused]);

  return (
    <div
      ref={viewport}
      className={styles.scrollArea}
      role="region"
      aria-label={label}
      tabIndex={0}
      onTouchStart={() => { resumeAt.current = Infinity; }}
      onTouchEnd={(event) => {
        if (!event.touches.length) resumeAt.current = performance.now() + 1500;
      }}
      onTouchCancel={() => { resumeAt.current = performance.now() + 1500; }}
    >
      <ul className={styles.strip}>
        {images.map((image) => (
          <li key={image.title}><GalleryPreviewCard {...image} imageOnly /></li>
        ))}
        {images.map((image, index) => (
          <li
            key={`repeat-${image.title}`}
            ref={index === 0 ? repeatStart : undefined}
            className={styles.repeat}
            aria-hidden="true"
            inert
          >
            <GalleryPreviewCard {...image} imageOnly />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function GalleryStrip({ images }: { images: readonly GalleryImage[] }) {
  const [paused, setPaused] = useState(false);
  const midpoint = Math.ceil(images.length / 2);

  return (
    <>
      <button type="button" className={styles.motionToggle} onClick={() => setPaused((value) => !value)}>
        {paused ? "Resume scrolling" : "Pause scrolling"}
      </button>
      <div className={styles.rows}>
        <GalleryRow images={images.slice(0, midpoint)} direction={-1} label="First row of gallery photos" paused={paused} />
        <GalleryRow images={images.slice(midpoint)} direction={1} label="Second row of gallery photos" paused={paused} />
      </div>
    </>
  );
}
