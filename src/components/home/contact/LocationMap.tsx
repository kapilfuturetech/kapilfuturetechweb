import { companyContact } from "@/config/site";
import styles from "@/styles/home/contact/contact.module.css";

const mapQuery = encodeURIComponent(companyContact.address);

export default function LocationMap() {
  return (
    <iframe
      className={styles.map}
      title="Map of the Kapil Future Tech Hyderabad office"
      src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`}
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
}
