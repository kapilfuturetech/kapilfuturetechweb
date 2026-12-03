import Link from "next/link";
import { companyContact } from "@/config/site";
import styles from "@/styles/common/footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container-xl">
        <div className="row g-4">
          <div className="col-12 col-lg-5">
            <p className="text-lg font-bold">Kapil Future Tech</p>
            <p className="mt-2 text-sm">Made-in-India UAV avionics and flight software for commercial, industrial and agricultural operations.</p>
          </div>
          <nav className="col-12 col-sm-6 col-lg-3" aria-label="Footer navigation">
            <p className="font-semibold">Explore</p>
            <ul className="mt-2 grid gap-2 text-sm">
              <li><Link href="/products">Product catalog</Link></li>
              <li><Link href="/gallery">Media gallery</Link></li>
              <li><Link href="/#mission-vision">Mission and vision</Link></li>
            </ul>
          </nav>
          <div className="col-12 col-sm-6 col-lg-4">
            <p className="font-semibold">Get in touch</p>
            <address className="mt-2 grid gap-2 text-sm not-italic">
              <span>{companyContact.address}</span>
              <a href={`mailto:${companyContact.email}`}>{companyContact.email}</a>
              <a href={companyContact.phoneHref}>{companyContact.phone}</a>
            </address>
          </div>
        </div>
      </div>
    </footer>
  );
}
