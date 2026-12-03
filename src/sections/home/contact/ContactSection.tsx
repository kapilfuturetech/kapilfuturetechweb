import { companyContact } from "@/config/site";
import ContactForm from "@/components/home/contact/ContactForm";
import LocationMap from "@/components/home/contact/LocationMap";
import styles from "@/styles/home/contact/contact.module.css";

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(companyContact.address)}`;

export default function ContactSection() {
  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <div className="container-xl">
        <header className={styles.header}>
          <h2 id="contact-title">Get in touch with Kapil Future Tech</h2>
          <p>Talk to us about product selection, integration support, or a demo.</p>
        </header>
        <div className={styles.contactLayout}>
          <div className={styles.enquiry}>
            <h3>Send an enquiry</h3>
            <ContactForm email={companyContact.email} />
          </div>
          <aside className={styles.office} aria-labelledby="office-title">
            <div className={styles.officeDetails}>
              <h3 id="office-title">Hyderabad office</h3>
              <address>
                <span>{companyContact.address}</span>
                <div className={styles.officeLinks}>
                  <a href={`mailto:${companyContact.email}`}>{companyContact.email}</a>
                  <a href={companyContact.phoneHref}>{companyContact.phone}</a>
                </div>
              </address>
              <a className={styles.directions} href={mapsUrl}>
                Get directions <span aria-hidden="true">↗</span>
              </a>
            </div>
            <LocationMap />
          </aside>
        </div>
      </div>
    </section>
  );
}
