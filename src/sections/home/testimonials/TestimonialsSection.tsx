"use client";

import { useCarouselRotation } from "@/hooks/use-carousel-rotation";
import TestimonialCard from "@/components/home/testimonials/TestimonialCard";
import { testimonials } from "@/data/home/testimonials";
import styles from "@/styles/home/testimonials/testimonials.module.css";

export default function TestimonialsSection() {
  const { carousel, active, setActive, move, canRotate, rotating, toggleRotation } = useCarouselRotation(testimonials.length, 8000);

  return (
    <section ref={carousel} id="testimonials" className={styles.section} aria-labelledby="testimonials-title">
      <div className={`container-xl ${styles.layout}`}>
        <header className={styles.header}>
          <h2 id="testimonials-title">What Commercial Drone Operators Say</h2>
          <p>Sample testimonials from the prototype.</p>
        </header>
        <div id="testimonial-quotes" className={styles.quotes} aria-live={rotating ? "off" : "polite"}>
          {testimonials.map((item, index) => (
            <TestimonialCard key={item.company} {...item} active={index === active} />
          ))}
        </div>
        <div className={styles.controls} role="group" aria-label="Browse testimonials">
          {canRotate && (
            <button
              type="button"
              className={styles.rotationControl}
              aria-label={rotating ? "Pause testimonials" : "Play testimonials"}
              onClick={toggleRotation}
            >
              <span aria-hidden="true">{rotating ? "Ⅱ" : "▶"}</span>
            </button>
          )}
          <button type="button" aria-label="Previous testimonial" aria-controls="testimonial-quotes" onClick={() => move(-1)}>←</button>
          <button type="button" aria-label="Next testimonial" aria-controls="testimonial-quotes" onClick={() => move(1)}>→</button>
          <div className={styles.dots}>
            {testimonials.map(({ company }, index) => (
              <button
                key={company}
                type="button"
                aria-label={`Show testimonial from ${company}`}
                aria-pressed={index === active}
                aria-controls="testimonial-quotes"
                onClick={() => setActive(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
