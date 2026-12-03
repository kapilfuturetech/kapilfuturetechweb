import { pageMetadata } from "@/config/seo";
import MissionVisionSection from "@/sections/home/mission-vision/MissionVisionSection";
import ReliabilitySection from "@/sections/home/reliability/ReliabilitySection";

export const metadata = pageMetadata.about;

export default function AboutPage() {
  return (
    <main className="flex-1">
      <ReliabilitySection />
      <MissionVisionSection />
    </main>
  );
}
