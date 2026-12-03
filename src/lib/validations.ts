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

export type EnquiryField = keyof typeof enquiryFields;
export type Enquiry = Record<EnquiryField, string>;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export function validateEnquiry(data: FormData) {
  const errors: EnquiryErrors = {};
  const enquiry = {} as Enquiry;
  for (const field of Object.keys(enquiryFields) as EnquiryField[]) {
    const value = data.get(field) ?? "";
    enquiry[field] = typeof value === "string" ? value.trim() : "";
    if (typeof value !== "string") errors[field] = "Enter a text value.";
    else if (enquiry[field].length > enquiryFields[field]) {
      errors[field] = `Use ${enquiryFields[field]} characters or fewer.`;
    }
  }

  if (!enquiry.name) errors.name ??= "Enter your full name.";
  if (!enquiry.email) errors.email ??= "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) {
    errors.email ??= "Enter a valid email address, such as name@example.com.";
  }

  const brochure = enquiry.category === brochureCategory;
  if (!enquiry.phone && brochure) errors.phone ??= "Enter your mobile number.";
  if (enquiry.phone) {
    const digits = enquiry.phone.replace(/\D/g, "");
    if (!/^[+\d() .-]+$/.test(enquiry.phone) || digits.length < 7 || digits.length > 15) {
      errors.phone ??= "Enter a valid phone number with 7 to 15 digits.";
    }
  }

  if (brochure && !enquiry.city) errors.city ??= "Enter your city.";
  if (brochure || enquiry.category === productEnquiryCategory) {
    if (!enquiry.product) errors.product ??= "Select a product.";
  } else {
    if (!enquiryCategories.some((category) => category === enquiry.category)) {
      errors.category ??= "Select an enquiry category.";
    }
    if (!enquiry.message) errors.message ??= "Describe your project requirements.";
  }

  return { enquiry: Object.keys(errors).length ? null : enquiry, errors };
}

export function parseEnquiry(data: FormData): Enquiry | null {
  return validateEnquiry(data).enquiry;
}
