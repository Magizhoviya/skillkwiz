import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* 4-Slide Actual Banner Carousel (Never Overlaps Header) */}
      <LetterCarousel />

      {/* Brand Tagline Strip */}
      <section className="bg-[#f6c648] border-b border-amber-400/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <h2 className="text-base sm:text-lg font-extrabold text-[#00418d]">
            SkillKwiz – Verified Skills, Simplified Hiring
          </h2>
          <p className="text-xs sm:text-sm font-medium text-[#00316e]">
            Accurate insights into the skill levels of your current and prospective workforce.
            <Link
              href="/about"
              className="ml-2 underline font-semibold hover:text-[#f73e5d] transition-colors"
            >
              Learn More
            </Link>
          </p>
        </div>
      </section>

      {/* Main Content Sections */}
      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}
