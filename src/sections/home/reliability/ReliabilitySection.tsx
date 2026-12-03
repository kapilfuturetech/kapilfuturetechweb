import MetricCard from "@/components/home/reliability/MetricCard";
import ReliabilityCard from "@/components/home/reliability/ReliabilityCard";
import { reliabilityMetrics } from "@/data/home/reliability";
import styles from "@/styles/home/reliability/reliability.module.css";

export default function ReliabilitySection() {
  return (
    <section id="reliability" className={styles.section} aria-labelledby="reliability-title">
      <div className="container-xl">
        <header className={styles.heading}>
          <h2 id="reliability-title">About Kapil Future Tech</h2>
        </header>
        <div className={styles.layout}>
          <ReliabilityCard />
          <dl className={styles.metrics} aria-label="Engineering and support">
            {reliabilityMetrics.map((metric) => (
              <MetricCard key={metric.label} {...metric} />
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
