import type { testimonials } from "@/data/home/testimonials";
import styles from "@/styles/home/testimonials/testimonials.module.css";

export default function TestimonialCard({ role, quote, active }: (typeof testimonials)[number] & { active: boolean }) {
  return (
    <figure className={styles.card} data-active={active} inert={!active} aria-hidden={!active}>
      <span className={styles.quoteMark} aria-hidden="true">“</span>
      <blockquote className={styles.quote}>
        <p>{quote}</p>
      </blockquote>
      <figcaption className={styles.credit}>{role}</figcaption>
    </figure>
  );
}
