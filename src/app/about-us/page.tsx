import { pageMetadata } from "@/config/seo";
import HomeScreen from "@/screens/home/HomeScreen";
import ScrollToAboutSection from "./ScrollToAboutSection";

export const metadata = pageMetadata.about;

export default function AboutPage() {
  return (
    <>
      <HomeScreen />
      <ScrollToAboutSection />
    </>
  );
}
