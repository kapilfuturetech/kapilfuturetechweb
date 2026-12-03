import HeroBadge from "./HeroBadge";
import HeroStats from "./HeroStats";
import styles from "@/styles/home/hero/hero.module.css";

export default function HeroContent() {
  return (
    <div className={styles.content}>
      <HeroBadge />
      <h1 id="hero-title">Indigenous UAV Subsystems & Software Solutions</h1>
      <p className={styles.intro}>
        Made-in-India flight controllers, navigation modules and avionics accessories,
        alongside ground control software for commercial and agricultural UAVs.
      </p>
      <div className={`mt-6 flex flex-wrap gap-2.5 ${styles.actions}`}>
        <a className={styles.primary} href="#products-hub">
          Explore Products <span aria-hidden="true">↓</span>
        </a>
        <a className={styles.secondary} href="#gallery-preview">
          View Gallery <span aria-hidden="true">↓</span>
        </a>
      </div>
      <HeroStats />
    </div>
  );
}
