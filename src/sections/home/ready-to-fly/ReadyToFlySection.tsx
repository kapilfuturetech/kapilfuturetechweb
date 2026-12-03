import styles from "@/styles/common/home-sections.module.css";

export default function ReadyToFlySection() {
  return (
    <section className={`mt-8 rounded-lg p-5 md:p-6 ${styles.tinted}`} aria-labelledby="ready-title">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 id="ready-title" className="text-xl font-bold">Need Ready-to-Fly Kits or Propulsion Spares?</h3>
          <p className="mt-1 max-w-xl text-sm text-slate-700">
            Browse DroneKits for motors, ESCs, airframes, and replacement parts.
          </p>
        </div>
        <a className={styles.button} href="https://dronekits.in">Visit DroneKits <span className="ml-2" aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
