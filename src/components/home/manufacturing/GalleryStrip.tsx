"use client";

import { useEffect, useRef } from "react";
import GalleryPreviewCard from "@/components/home/manufacturing/GalleryPreviewCard";
import styles from "@/styles/home/manufacturing/manufacturing.module.css";

type GalleryImage = { title: string; description: string; image: string };

export default function GalleryStrip({ images }: { images: readonly GalleryImage[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const repeatStart = useRef<HTMLLIElement>(null);
  const resumeAt = useRef(0);

  useEffect(() => {
    const scroller = viewport.current;
    const repeat = repeatStart.current;
    if (!scroller || !repeat) return;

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
        if (loopWidth > 0) {
          remainder += elapsed * .035;
          const step = Math.floor(remainder);
          remainder -= step;
          if (step) scroller.scrollLeft = (scroller.scrollLeft + step) % loopWidth;
        }
      }
      frame = window.requestAnimationFrame(move);
    };

    frame = window.requestAnimationFrame(move);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      ref={viewport}
      className={styles.scrollArea}
      role="region"
      aria-label="Scrollable gallery photos"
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
