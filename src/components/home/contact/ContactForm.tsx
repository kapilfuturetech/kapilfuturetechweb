"use client";

import { useRef, useState, type FormEvent } from "react";
import { brochureCategory, enquiryCategories, enquiryFields, productEnquiryCategory } from "@/lib/validations";
import styles from "@/styles/home/contact/contact.module.css";
import shared from "@/styles/common/home-sections.module.css";

type ContactFormProps = {
  email: string;
  product?: string;
  brochure?: boolean;
  category?: (typeof enquiryCategories)[number];
};

export default function ContactForm({ email, product, brochure = false, category = "General enquiry" }: ContactFormProps) {
  const attempt = useRef<{ id: string; fingerprint: string } | null>(null);
  const sending = useRef(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [localTest, setLocalTest] = useState(false);
  const [brochureUrl, setBrochureUrl] = useState("");

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const fingerprint = JSON.stringify([...data.entries()]);
    if (attempt.current?.fingerprint !== fingerprint) {
      attempt.current = { id: crypto.randomUUID(), fingerprint };
    }
    sending.current = true;
    setStatus("sending");
    setError("");
    setBrochureUrl("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Idempotency-Key": attempt.current.id },
        body: data,
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) {
        throw new Error(result.error || "We couldn’t confirm your submission. Please try again.");
      }
      if (brochure && typeof result.brochure !== "string") {
        throw new Error("The brochure could not be loaded. Please try again.");
      }
      attempt.current = null;
      form.reset();
      setLocalTest(result.localTest === true);
      setStatus("sent");
      if (brochure && typeof result.brochure === "string") {
        setBrochureUrl(result.brochure);
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We couldn’t confirm your submission.");
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }

  return (
    <form onSubmit={submitEnquiry} method="post" action="/api/contact" className={`${styles.form} ${styles.panel}`}>
      <fieldset hidden={Boolean(brochureUrl)} disabled={status === "sending"}>
        <div className="row g-3">
          <label className="col-12 col-sm-6">Full Name <input name="name" autoComplete="name" maxLength={enquiryFields.name} required /></label>
          <label className="col-12 col-sm-6">{brochure ? "Email Address" : "Work email"} <input name="email" type="email" autoComplete="email" maxLength={enquiryFields.email} required /></label>
          <label className="col-12 col-sm-6">{brochure ? "Mobile Number" : "Contact phone"} <input name="phone" type="tel" autoComplete="tel" maxLength={enquiryFields.phone} required={brochure} /></label>
          <label className="col-12 col-sm-6">{brochure ? "Company Name (optional)" : "Organization"} <input name="organization" autoComplete="organization" maxLength={enquiryFields.organization} /></label>
          {product ? (
            <>
              {brochure && <label className="col-12 col-sm-6">City <input name="city" autoComplete="address-level2" maxLength={enquiryFields.city} required /></label>}
              <label className="col-12 col-sm-6">Product Interested In <input name="product" value={product} readOnly /></label>
              <input type="hidden" name="category" value={brochure ? brochureCategory : productEnquiryCategory} />
              <input type="hidden" name="message" value="" />
            </>
          ) : (
            <>
              <label className="col-12">Enquiry category
                <select name="category" defaultValue={category}>
                  {enquiryCategories.map((option) => <option key={option}>{option}</option>)}
                </select>
              </label>
              <input type="hidden" name="product" value={product ?? ""} />
              <label className="col-12">Project requirements
                <textarea name="message" maxLength={enquiryFields.message} rows={4} required />
              </label>
            </>
          )}
        </div>
        <button type="submit" className={`mt-4 cursor-pointer ${shared.button}`}>
          {status === "sending" ? "Sending…" : brochure ? "Submit contact details" : "Send enquiry"}
        </button>
      </fieldset>
      <p className="mt-2 text-sm text-slate-700" role="status">
        {status === "sent" && (localTest ? "Test enquiry saved locally." : "Your enquiry was submitted. Thank you.")}
        {status === "error" && <>{error} You can also <a className={shared.link} href={`mailto:${email}`}>email us</a>.</>}
      </p>
      {brochureUrl && <a className={`mt-3 ${shared.button}`} href={brochureUrl} download>Download PDF</a>}
    </form>
  );
}
