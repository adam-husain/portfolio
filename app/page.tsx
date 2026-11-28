import HeroSection from "./components/HeroSection";
import CareerProjectsSection from "./components/CareerProjectsSection";
import CvProjectsSection from "./components/CvProjectsSection";
import TedTalkSection from "./components/TedTalkSection";
import EducationSection from "./components/EducationSection";
import SkillsSection from "./components/SkillsSection";
import FooterSection from "./components/FooterSection";
import NoscriptContent from "./components/NoscriptContent";

export default function Home() {
  return (
    <>
      {/* Skip link for keyboard / assistive-tech users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded focus:bg-primary focus:px-4 focus:py-2 focus:text-secondary"
      >
        Skip to main content
      </a>

      <main id="main-content">
        <HeroSection />
        <CareerProjectsSection />
        <CvProjectsSection />
        <TedTalkSection />
        <EducationSection />
        <SkillsSection />
      </main>

      <FooterSection />
      <NoscriptContent />

      {/* Outline for .year-marker: grows the filled digits by 1px and cuts the
          fill out, leaving only the outer edge. Unlike text-stroke, it never
          traces the overlapping contours inside the variable font's glyphs. */}
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <filter id="year-outline" x="-5%" y="-10%" width="110%" height="120%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="1" result="grown" />
          <feComposite in="grown" in2="SourceAlpha" operator="out" result="ring" />
          <feFlood floodColor="#f6aa1c" floodOpacity="0.65" />
          <feComposite in2="ring" operator="in" />
        </filter>
      </svg>
    </>
  );
}
