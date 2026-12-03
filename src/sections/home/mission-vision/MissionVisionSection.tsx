import MissionVisionCard from "@/components/home/mission-vision/MissionVisionCard";
import { missionVision } from "@/data/home/mission-vision";
import styles from "@/styles/home/mission-vision/mission-vision.module.css";

export default function MissionVisionSection() {
  return (
    <section id="mission-vision" className={styles.section} aria-labelledby="mission-title">
      <div className="container-xl">
        <header className={styles.header}>
          <h2 id="mission-title">Mission &amp; Vision</h2>
          <p>Developing flight systems in Hyderabad for UAV operators in India and abroad.</p>
        </header>
        <div className={styles.cards}>
          {missionVision.map((item) => (
            <MissionVisionCard key={item.label} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
