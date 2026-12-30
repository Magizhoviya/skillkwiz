"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useUI } from "@/contexts/ui-context";

interface CarouselSlide {
  badge: string;
  letters: string[];
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

const SLIDES: CarouselSlide[] = [
  {
    badge: "ELEVATE YOUR BUSINESS",
    letters: ["S", "K", "I", "L", "L"],
    title: "Skill Assessment",
    description:
      "Evaluate your knowledge with our comprehensive skill tests — conducted with the utmost knowledge, integrity, trust, respect, and security.",
    image: "/images/homepage/Carousel/Drivers License.jpg",
    imageAlt: "Authenticated candidate identification for Skill Assessment",
  },
  {
    badge: "ACCURATE INSIGHTS",
    letters: ["Q", "U", "I", "Z"],
    title: "Quiz Excellence",
    description:
      "Interactive quizzes designed by industry experts to provide accurate insights into the skill levels of your current and prospective workforce.",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    imageAlt: "Selecting standout candidates through Quiz Excellence",
  },
  {
    badge: "SECURE CENTERS",
    letters: ["L", "E", "A", "R", "N"],
    title: "Learning Journey",
    description:
      "Continuous improvement through personalized feedback inside secure, content-aware testing environments.",
    image: "/images/homepage/Carousel/Secure Center.jpg",
    imageAlt: "Candidates taking assessments inside a Secure Center",
  },
  {
    badge: "VERIFIED REPORTS",
    letters: ["H", "I", "R", "E"],
    title: "Hiring Simplified",
    description:
      "Connect verified skills with the right opportunities using our extensive Skill Library and authenticated reports.",
    image: "/images/homepage/Carousel/Skill Library.jpg",
    imageAlt: "Verified and tested skills in the SkillKwiz Skill Library",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { openSignup } = useUI();

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 5500);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  return (
    <section
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#f4f8fd] via-white to-[#e8f1fb] border-b border-slate-200/70"
      aria-label="Featured SkillKwiz Banners"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") nextSlide();
        if (e.key === "ArrowLeft") prevSlide();
      }}
    >
      {/* Subtle decorative background accents */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#c3dfff]/35 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#f6c648]/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
        {/* Carousel viewport */}
        <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg border border-slate-200/80">
          <div
            className="flex transition-transform duration-700 ease-out will-change-transform"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {SLIDES.map((slide, index) => (
              <div
                key={slide.title}
                className="w-full shrink-0 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8 p-6 sm:p-8 lg:p-12 min-h-[420px] sm:min-h-[440px] lg:min-h-[460px]"
                aria-hidden={index !== currentSlide}
              >
                {/* Left Content Column */}
                <div className="lg:col-span-6 flex flex-col justify-center text-center lg:text-left order-2 lg:order-1">
                  <div className="mb-3 inline-flex items-center justify-center lg:justify-start gap-2">
                    <span className="inline-block rounded-full bg-[#e8f1fb] px-3.5 py-1 text-xs font-bold tracking-wider text-[#00418d]">
                      {slide.badge}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      0{index + 1} / 0{SLIDES.length}
                    </span>
                  </div>

                  {/* Letter Tiles */}
                  <div
                    className="mb-4 flex flex-wrap justify-center lg:justify-start gap-2"
                    aria-hidden="true"
                  >
                    {slide.letters.map((letter, letterIdx) => (
                      <span
                        key={`${slide.title}-${letterIdx}`}
                        className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#00418d] to-[#0066cc] text-sm sm:text-base font-extrabold text-white shadow-sm"
                      >
                        {letter}
                      </span>
                    ))}
                  </div>

                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#00418d] mb-3">
                    {slide.title}
                  </h1>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-6">
                    {slide.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                    <Link
                      href="/services"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00418d] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#042578] transition-colors"
                    >
                      Get Started
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openSignup("signup")}
                      className="inline-flex items-center justify-center rounded-full bg-[#f73e5d] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#e12f4e] transition-colors"
                    >
                      Sign Up Free
                    </button>
                  </div>
                </div>

                {/* Right Image Column */}
                <div className="lg:col-span-6 order-1 lg:order-2 flex items-center justify-center">
                  <div className="relative w-full h-[220px] sm:h-[280px] lg:h-[340px] rounded-xl bg-white border border-slate-100 p-3 sm:p-4 flex items-center justify-center overflow-hidden shadow-inner">
                    <Image
                      src={slide.image}
                      alt={slide.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      priority={index === 0}
                      className="object-contain p-2"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Previous / Next Controls */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous banner slide"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#00418d] shadow-md border border-slate-200 hover:bg-[#00418d] hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#00418d]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next banner slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#00418d] shadow-md border border-slate-200 hover:bg-[#00418d] hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#00418d]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Bottom Controls / Indicators */}
          <div className="absolute bottom-3 left-0 right-0 flex items-center justify-center gap-2 z-10">
            {SLIDES.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to banner ${index + 1}: ${slide.title}`}
                aria-current={index === currentSlide ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? "w-8 bg-[#f73e5d]"
                    : "w-2.5 bg-slate-300 hover:bg-[#00418d]/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
