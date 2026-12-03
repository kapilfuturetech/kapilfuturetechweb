import ProductCatalog from "@/components/home/catalog/ProductCatalog";
import ContactSection from "@/sections/home/contact/ContactSection";
import HeroSection from "@/sections/home/hero/HeroSection";
import ManufacturingSection from "@/sections/home/manufacturing/ManufacturingSection";
import MissionVisionSection from "@/sections/home/mission-vision/MissionVisionSection";
import ReliabilitySection from "@/sections/home/reliability/ReliabilitySection";
import TestimonialsSection from "@/sections/home/testimonials/TestimonialsSection";

export default function HomeScreen() {
  return (
    <main className="flex-1">
      <HeroSection />
      <ReliabilitySection />
      <ProductCatalog />
      <ManufacturingSection />
      <MissionVisionSection />
      <TestimonialsSection />
      <ContactSection />
    </main>
  );
}
