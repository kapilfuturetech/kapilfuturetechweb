import type { missionVision } from "@/data/home/mission-vision";
import styles from "@/styles/home/mission-vision/mission-vision.module.css";

export default function MissionVisionCard({ label, title, description, priorities }: (typeof missionVision)[number]) {
  return (
    <article className={styles.card} data-purpose={label.toLowerCase()}>
      <p className={styles.label}>{label}</p>
      <h3>{title}</h3>
      <p className={styles.description}>{description}</p>
      <ul className={styles.priorities}>
        {priorities.map((priority) => <li key={priority}>{priority}</li>)}
      </ul>
    </article>
  );
}
