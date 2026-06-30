import { useTranslations } from "next-intl";
import HeroSection from "@/components/sections/HeroSection";
import StepsSection from "@/components/sections/StepsSection";
import FeaturedToursSection from "@/components/sections/FeaturedToursSection";
import BlogNewsSection from "@/components/sections/BlogNewsSection";

export default function HomePage() {
  useTranslations("HomePage");

  return (
    <>
      <HeroSection />
      <StepsSection />
      <FeaturedToursSection />
      <BlogNewsSection />
    </>
  );
}
