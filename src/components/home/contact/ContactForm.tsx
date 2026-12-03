"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { brochureCategory, enquiryCategories, enquiryFields, productEnquiryCategory, validateEnquiry, type EnquiryErrors, type EnquiryField } from "@/lib/validations";
import styles from "@/styles/home/contact/contact.module.css";
import shared from "@/styles/common/home-sections.module.css";

type ContactFormProps = {
  email: string;
  product?: string;
  brochure?: boolean;
  category?: (typeof enquiryCategories)[number];
};

export default function ContactForm({ email, product, brochure = false, category = "General enquiry" }: ContactFormProps) {
  const errorPrefix = useId();
  const attempt = useRef<{ id: string; fingerprint: string } | null>(null);
  const sending = useRef(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [localTest, setLocalTest] = useState(false);
  const [brochureUrl, setBrochureUrl] = useState("");
  const [fieldErrors, setFieldErrors] = useState<EnquiryErrors>({});
  const invalid = Object.keys(fieldErrors).length > 0;

  function fieldProps(field: EnquiryField) {
    return {
      name: field,
      "aria-invalid": fieldErrors[field] ? true : undefined,
      "aria-describedby": fieldErrors[field] ? `${errorPrefix}-${field}` : undefined,
    };
  }

  function fieldError(field: EnquiryField) {
    return fieldErrors[field] && (
      <span id={`${errorPrefix}-${field}`} className={styles.fieldError}>{fieldErrors[field]}</span>
    );
  }

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const validation = validateEnquiry(data);
    setFieldErrors(validation.errors);
    if (!validation.enquiry) {
      setStatus("idle");
      const firstInvalid = Array.from(form.elements).find((element) =>
        (element instanceof HTMLInputElement || element instanceof HTMLSelectElement ||
          element instanceof HTMLTextAreaElement) && element.type !== "hidden" &&
        validation.errors[element.name as EnquiryField],
      );
      if (firstInvalid instanceof HTMLElement) firstInvalid.focus();
      return;
    }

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
    <form
      onSubmit={submitEnquiry}
      onChange={(event) => {
        const field = event.target.getAttribute("name") as EnquiryField | null;
        if (!field || !fieldErrors[field]) return;
        setFieldErrors((current) => {
          const updated = { ...current };
          delete updated[field];
          return updated;
        });
      }}
      noValidate
      method="post"
      action="/api/contact"
      className={`${styles.form} ${styles.panel}`}
    >
      <fieldset hidden={Boolean(brochureUrl)} disabled={status === "sending"}>
        <div className="row g-3">
          <label className="col-12 col-sm-6">Full Name
            <input {...fieldProps("name")} autoComplete="name" maxLength={enquiryFields.name} required />
            {fieldError("name")}
          </label>
          <label className="col-12 col-sm-6">{brochure ? "Email Address" : "Work email"}
            <input {...fieldProps("email")} type="email" autoComplete="email" maxLength={enquiryFields.email} required />
            {fieldError("email")}
          </label>
          <label className="col-12 col-sm-6">{brochure ? "Mobile Number" : "Contact phone (optional)"}
            <input {...fieldProps("phone")} type="tel" autoComplete="tel" maxLength={enquiryFields.phone} required={brochure} />
            {fieldError("phone")}
          </label>
          <label className="col-12 col-sm-6">{brochure ? "Company Name (optional)" : "Organization (optional)"}
            <input {...fieldProps("organization")} autoComplete="organization" maxLength={enquiryFields.organization} />
            {fieldError("organization")}
          </label>
          {product ? (
            <>
              {brochure && (
                <label className="col-12 col-sm-6">City
                  <input {...fieldProps("city")} autoComplete="address-level2" maxLength={enquiryFields.city} required />
                  {fieldError("city")}
                </label>
              )}
              <label className="col-12 col-sm-6">Product Interested In
                <input {...fieldProps("product")} value={product} readOnly />
                {fieldError("product")}
              </label>
              <input type="hidden" name="category" value={brochure ? brochureCategory : productEnquiryCategory} />
              <input type="hidden" name="message" value="" />
            </>
          ) : (
            <>
              <label className="col-12">Enquiry category
                <select {...fieldProps("category")} defaultValue={category}>
                  {enquiryCategories.map((option) => <option key={option}>{option}</option>)}
                </select>
                {fieldError("category")}
              </label>
              <input type="hidden" name="product" value={product ?? ""} />
              <label className="col-12">Project requirements
                <textarea {...fieldProps("message")} maxLength={enquiryFields.message} rows={4} required />
                {fieldError("message")}
              </label>
            </>
          )}
        </div>
        <button type="submit" className={`mt-4 cursor-pointer ${shared.button}`}>
          {brochure ? "Submit contact details" : "Send enquiry"}
        </button>
      </fieldset>
      <div className={styles.submitFeedback} data-state={invalid ? "error" : status} role="status">
        {invalid && "Check the highlighted fields and try again."}
        {status === "sending" && (
          <>
            <p>Submitting your details…</p>
            <span className={styles.submitProgress} aria-hidden="true" />
          </>
        )}
        {status === "sent" && (
          <p className={styles.submitSuccess}>
            <span aria-hidden="true">✓</span>
            {localTest ? "Test enquiry saved locally." : brochureUrl ? "Your brochure is ready." : "Your enquiry was submitted. Thank you."}
          </p>
        )}
        {status === "error" && <>{error} You can also <a className={shared.link} href={`mailto:${email}`}>email us</a>.</>}
      </div>
      {brochureUrl && <a className={`mt-3 ${shared.button}`} href={brochureUrl} download>Download PDF</a>}
    </form>
  );
}
