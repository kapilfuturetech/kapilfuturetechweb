import type { testimonials } from "@/data/home/testimonials";
import styles from "@/styles/home/testimonials/testimonials.module.css";

export default function TestimonialCard({ company, role, quote, active }: (typeof testimonials)[number] & { active: boolean }) {
  const initials = company.split(" ").map((word) => word[0]).slice(0, 2).join("");

  return (
    <figure className={styles.card} data-active={active} inert={!active} aria-hidden={!active}>
      <span className={styles.quoteMark} aria-hidden="true">“</span>
      <blockquote className={styles.quote}>
        <p>{quote}</p>
      </blockquote>
      <figcaption className={styles.credit}>
        <span className={styles.initials} aria-hidden="true">{initials}</span>
        <div>
          <p className={styles.company}>{company}</p>
          <p className={styles.role}>{role}</p>
        </div>
      </figcaption>
    </figure>
  );
}
