import { pageMetadata } from "@/config/seo";
import ContactSection from "@/sections/home/contact/ContactSection";

export const metadata = pageMetadata.contact;

export default function ContactPage() {
  return <main className="flex-1"><ContactSection /></main>;
}
