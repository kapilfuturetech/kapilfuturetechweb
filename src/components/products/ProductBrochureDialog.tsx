"use client";

import { useId, useRef } from "react";
import ContactForm from "@/components/home/contact/ContactForm";
import styles from "@/styles/products/details.module.css";

export default function ProductBrochureDialog({ email, product }: { email: string; product: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <>
      <button
        type="button"
        className={styles.secondary}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        Download Product Brochure
      </button>
      <dialog ref={dialog} className={styles.brochureDialog} aria-labelledby={titleId}>
        <div className={styles.dialogHeader}>
          <h2 id={titleId}>Download Product Brochure</h2>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close brochure form">
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <p className={styles.dialogIntro}>Enter your contact details to download the brochure for {product}.</p>
        <ContactForm email={email} product={product} brochure />
      </dialog>
    </>
  );
}
