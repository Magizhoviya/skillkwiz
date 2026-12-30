"use client";

import { useState, useEffect, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface Testimonial {
  id: number;
  name: string;
  title: string;
  quote: string;
  image: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Jennifer Cooper",
    title: "Startup Founder, TechFlow",
    quote:
      "SkillKwiz has transformed our hiring process. We've reduced our time-to-hire by 40% and improved candidate quality significantly. The detailed skill reports give us confidence in every hiring decision.",
    image: "/images/homepage/6.png",
  },
  {
    id: 2,
    name: "Michael Donovan",
    title: "HR Director, Global Systems",
    quote:
      "As an enterprise with hundreds of technical hires annually, SkillKwiz has been invaluable. Their comprehensive skill assessments and secure testing environment ensure we get accurate insights into candidate capabilities.",
    image: "/images/homepage/5.png",
  },
  {
    id: 3,
    name: "David Chen",
    title: "CTO, FutureTech Solutions",
    quote:
      "The technical assessments from SkillKwiz have been spot-on. We're able to quickly identify candidates with the right skills, saving our engineering team countless hours of interview time.",
    image: "/images/homepage/7.png",
  },
  {
    id: 4,
    name: "Sarah Johnson",
    title: "Talent Acquisition, InnovateTech",
    quote:
      "The flexibility of SkillKwiz's platform is what sets it apart. We can customize assessments to our specific needs, and the detailed reports help us make data-driven hiring decisions every time.",
    image: "/images/homepage/6.png",
  },
  {
    id: 5,
    name: "Emily Rodriguez",
    title: "Recruiting Manager, Innovate Inc",
    quote:
      "SkillKwiz has become an essential part of our hiring toolkit. The platform is intuitive, the assessments are comprehensive, and the customer support is exceptional.",
    image: "/images/homepage/5.png",
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goToPrev = useCallback(() => {
    setActiveIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  }, []);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(goToNext, 5500);
    return () => clearInterval(timer);
  }, [isPaused, goToNext]);

  const total = TESTIMONIALS.length;
  const prevItem = TESTIMONIALS[(activeIndex - 1 + total) % total];
  const currentItem = TESTIMONIALS[activeIndex];
  const nextItem = TESTIMONIALS[(activeIndex + 1) % total];

  const cards = [
    { item: prevItem, isActive: false },
    { item: currentItem, isActive: true },
    { item: nextItem, isActive: false },
  ];

  return (
    <section
      className="py-12 md:py-16 bg-[#f4f8fd]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <span className="inline-block rounded-full bg-white border border-[#c3dfff] px-3.5 py-1 text-xs font-bold tracking-wider text-[#00418d] mb-2">
            TESTIMONIALS
          </span>
          <h2 className="text-3xl font-extrabold text-[#00418d]">
            What Our Clients Say
          </h2>
        </div>

        <div className="relative px-0 md:px-12">
          {/* Navigation Buttons */}
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Previous testimonial"
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full bg-white text-[#00418d] shadow-md border border-slate-200 hover:bg-[#00418d] hover:text-white transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={goToNext}
            aria-label="Next testimonial"
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full bg-white text-[#00418d] shadow-md border border-slate-200 hover:bg-[#00418d] hover:text-white transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Cards Grid (Always populated — zero SSR flash) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center mb-6">
            {cards.map(({ item, isActive }, slotIdx) => (
              <div
                key={`${slotIdx}-${item.id}`}
                onClick={() => !isActive && setActiveIndex(item.id - 1)}
                className={`rounded-2xl text-white transition-all duration-300 flex flex-col items-center text-center ${
                  isActive
                    ? "md:col-span-6 bg-[#00418d] p-7 shadow-xl min-h-[290px] justify-center"
                    : "hidden md:flex md:col-span-3 bg-[#335f92]/85 p-5 shadow-md min-h-[230px] justify-center opacity-80 hover:opacity-100 cursor-pointer"
                }`}
              >
                <div
                  className={`relative rounded-full overflow-hidden mb-3 border-2 border-white shrink-0 ${
                    isActive ? "h-20 w-20" : "h-14 w-14"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <h3 className={`font-bold ${isActive ? "text-lg" : "text-sm"}`}>
                  {item.name}
                </h3>
                <p
                  className={`text-blue-100 ${
                    isActive ? "text-xs mb-2" : "text-[11px] mb-1.5"
                  }`}
                >
                  {item.title}
                </p>
                <div className="flex gap-0.5 mb-3" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className={`fill-[#f6c648] text-[#f6c648] ${
                        isActive ? "h-4 w-4" : "h-3 w-3"
                      }`}
                    />
                  ))}
                </div>
                <p
                  className={`text-blue-50 leading-relaxed ${
                    isActive ? "text-sm" : "text-xs line-clamp-3"
                  }`}
                >
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
            ))}
          </div>

          {/* Mobile Controls + Dots */}
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous testimonial"
              className="md:hidden flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#00418d] shadow border border-slate-200"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show testimonial ${idx + 1}: ${item.name}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-7 bg-[#00418d]"
                      : "w-2.5 bg-slate-300 hover:bg-[#00418d]/50"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next testimonial"
              className="md:hidden flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#00418d] shadow border border-slate-200"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
