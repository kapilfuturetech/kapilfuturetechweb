import Image from "next/image";
import Link from "next/link";
import { companyContact } from "@/config/site";
import styles from "@/styles/common/footer.module.css";

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/kapilfuturetech",
    icon: <>
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.1" />
    </>,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@KapilFutureTech",
    icon: <path fillRule="evenodd" d="M6 4h12a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5H6a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5Zm4 4v8l6-4-6-4Z" />,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/kapil-future-tech/",
    icon: <path d="M6.5 8.5H3V21h3.5V8.5ZM4.75 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM21 13.8c0-3.8-1.9-5.6-4.6-5.6a4 4 0 0 0-3.6 1.9V8.5H9.3V21h3.5v-6.9c0-1.8.8-2.8 2.3-2.8 1.5 0 2.4 1 2.4 2.8V21H21v-7.2Z" />,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/people/Kapil-Future-Tech/61590482794477/",
    icon: <path d="M14 22v-9h3l.5-3.5H14V7.3c0-1 .3-1.8 1.8-1.8h1.9V2.4c-.3-.1-1.4-.4-2.9-.4-3 0-5 1.8-5 5.1v2.4H7V13h2.8v9H14Z" />,
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container-xl">
        <div className={styles.sections}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
              <Image src="/KFT-Logo.png" alt="Kapil Future Tech home" width={120} height={80} />
            </Link>
            <p>Made-in-India UAV avionics and flight software for commercial, industrial and agricultural operations.</p>
          </div>
          <nav aria-label="Footer navigation">
            <h2 className={styles.heading}>Explore</h2>
            <ul className={styles.detailLinks}>
              <li><Link href="/products">Product catalog</Link></li>
              <li><Link href="/gallery">Media gallery</Link></li>
              <li><Link href="/#mission-vision">Mission and vision</Link></li>
            </ul>
          </nav>
          <div>
            <h2 className={styles.heading}>Get in touch</h2>
            <address className={styles.detailLinks}>
              <a href={`mailto:${companyContact.email}`}>{companyContact.email}</a>
              <a href={companyContact.phoneHref}>{companyContact.phone}</a>
              <span>{companyContact.address}</span>
            </address>
          </div>
        </div>
        <nav className={styles.socialBar} aria-label="Kapil Future Tech social media">
          <h2 className={styles.heading}>Follow us</h2>
          <ul className={styles.socialLinks}>
            {socialLinks.map(({ name, href, icon }) => (
              <li key={name}>
                <a href={href} aria-label={name} title={name}>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                    {icon}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
