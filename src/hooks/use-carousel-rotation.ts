import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onChange: () => void) {
  const preference = window.matchMedia(motionQuery);
  preference.addEventListener("change", onChange);
  return () => preference.removeEventListener("change", onChange);
}

export function useCarouselRotation(slideCount: number, delay: number) {
  const carousel = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const reducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(motionQuery).matches,
    () => false,
  );
  const rotating = slideCount > 1 && !reducedMotion;

  useEffect(() => {
    if (!rotating) return;

    const timer = window.setInterval(() => {
      if (document.hidden || carousel.current?.matches(":hover, :focus-within")) return;
      setActive((index) => (index + 1) % slideCount);
    }, delay);
    return () => window.clearInterval(timer);
  }, [active, delay, rotating, slideCount]);

  function move(offset: number) {
    if (slideCount > 1) setActive((index) => (index + offset + slideCount) % slideCount);
  }

  return { carousel, active, setActive, move, rotating };
}
