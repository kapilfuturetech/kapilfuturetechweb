import styles from "@/styles/home/reliability/reliability.module.css";

type MetricCardProps = {
  label: string;
  value: string;
  description: string;
};

export default function MetricCard({ label, value, description }: MetricCardProps) {
  return (
    <div className={styles.metric}>
      <dt className={styles.label}>{label}</dt>
      <dd className={styles.metricBody}>
        <h3 className={styles.metricTitle}>{value}</h3>
        <p>{description}</p>
      </dd>
    </div>
  );
}
