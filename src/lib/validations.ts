export const enquiryCategories = [
  "Hardware procurement",
  "Ground control software",
  "Hyderabad facility demo",
  "Distribution partnership",
  "General enquiry",
] as const;

export const brochureCategory = "Brochure download";
export const productEnquiryCategory = "Product enquiry";

export const enquiryFields = {
  name: 120,
  email: 254,
  phone: 40,
  organization: 160,
  city: 120,
  category: 80,
  product: 180,
  message: 1500,
} as const;

type EnquiryField = keyof typeof enquiryFields;
export type Enquiry = Record<EnquiryField, string>;

export function parseEnquiry(data: FormData): Enquiry | null {
  const enquiry = {} as Enquiry;
  for (const field of Object.keys(enquiryFields) as EnquiryField[]) {
    const value = data.get(field) ?? (field === "city" ? "" : null);
    if (typeof value !== "string" || value.trim().length > enquiryFields[field]) return null;
    enquiry[field] = value.trim();
  }

  if (!enquiry.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) {
    return null;
  }
  if (enquiry.category === brochureCategory) {
    const digits = enquiry.phone.replace(/\D/g, "");
    if (!enquiry.product || !enquiry.city || !/^[+\d() .-]+$/.test(enquiry.phone) ||
      digits.length < 7 || digits.length > 15) return null;
  } else if (enquiry.category === productEnquiryCategory) {
    if (!enquiry.product) return null;
  } else if (!enquiry.message || !enquiryCategories.some((category) => category === enquiry.category)) {
    return null;
  }
  return enquiry;
}
