import Image from "next/image";
import styles from "@/styles/home/reliability/reliability.module.css";

export default function ReliabilityCard() {
  return (
    <article className={styles.company}>
      <div className={styles.companyCopy}>
        <p className={styles.origin}>Made in India</p>
        <h3>Avionics for UAV integration</h3>
        <p className={styles.description}>
          Pioneering indigenous engineering to deliver high-performance, industrial-grade drone technology Environment.
        </p>
      </div>
      <div className={styles.visual}>
        <Image
          src="/images/products/kft-avionics-product-render.webp"
          alt="KFT flight controller, GNSS antenna, and avionics accessories"
          fill
          sizes="(min-width: 992px) 540px, 90vw"
        />
      </div>
    </article>
  );
}
