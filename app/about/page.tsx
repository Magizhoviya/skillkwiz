"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useRef, useState } from "react";
import { useUI } from "@/contexts/ui-context";

const PILLARS = [
  {
    title: "OUR VISION",
    gif: "/images/aboutpage/eye.gif",
    alt: "Our Vision animation",
    text: "We envision a future where skill assessments empower companies to grow confidently by hiring and developing talent based on data, not guesswork.",
  },
  {
    title: "OUR MISSION",
    gif: "/images/aboutpage/mission.gif",
    alt: "Our Mission animation",
    text: "To provide accurate insights into the skill levels of current and prospective workforces through assessments conducted with knowledge, integrity, trust, respect, and security.",
  },
  {
    title: "OUR PURPOSE",
    gif: "/images/aboutpage/purpose.gif",
    alt: "Our Purpose animation",
    text: "SkillKwiz has a single purpose and that is to create stakeholder value by replacing lengthy screening cycles with reliable, authenticated skill evaluation.",
  },
];

export default function AboutPage() {
  const { openSignup } = useUI();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayClick = () => {
    setIsPlaying(true);
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Native controls remain available if autoplay is blocked
      });
    }
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative w-full bg-[#00418d] text-white overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover z-0"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-[#00286b]/90 via-[#00418d]/80 to-[#00286b]/85 z-[1]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
            <div className="lg:col-span-8 text-center lg:text-left">
              <span className="inline-block rounded-full bg-white/15 border border-white/25 px-3.5 py-1 text-xs font-bold tracking-wider text-[#f6c648] mb-4">
                ABOUT SKILLKWIZ
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
                ELEVATE YOUR BUSINESS.
              </h1>
              <p className="text-sm sm:text-base text-blue-50 max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-7">
                Skill Assessments Done With The Utmost Knowledge, Integrity,
                Trust, Respect And Security. Our Objective Is To Provide You
                With Accurate Insights Into The Skill Levels Of Your Current And
                Prospective Workforce.
              </p>
              <button
                type="button"
                onClick={() => openSignup("signup")}
                className="inline-flex items-center justify-center rounded-full bg-[#f73e5d] px-8 py-3 text-sm font-semibold text-white shadow-md hover:bg-[#e12f4e] transition-colors"
              >
                Sign Up
              </button>
            </div>

            <div className="hidden lg:flex lg:col-span-4 justify-center">
              <img
                src="/images/homepage/home_globe.gif"
                alt="SkillKwiz global assessment network"
                className="w-72 h-auto object-contain opacity-90 drop-shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Purpose Section (No Height Jumping) */}
      <section className="py-10 md:py-14 bg-[#f4f8fd]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {PILLARS.map((item) => (
              <div
                key={item.title}
                className="group bg-white hover:bg-[#00418d] transition-colors duration-300 p-6 rounded-2xl shadow-md border border-slate-200/80 flex flex-col items-center text-center"
              >
                <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-[#f4f8fd] group-hover:bg-white transition-colors p-2">
                  <img
                    src={item.gif}
                    alt={item.alt}
                    className="h-16 w-16 object-contain"
                  />
                </div>
                <h2 className="text-lg font-extrabold text-[#00418d] group-hover:text-white transition-colors mb-2.5">
                  {item.title}
                </h2>
                <p className="text-sm text-slate-600 group-hover:text-blue-50 leading-relaxed transition-colors">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-10 md:py-14 bg-white overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="md:col-span-6">
              <h2 className="text-3xl font-extrabold text-[#00418d] mb-4">
                Who We Are?
              </h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                We are your partner in skill assessment. Our expertise lies in
                assessing skill levels in people and quantifying them with
                clarity and consistency.
              </p>
              <blockquote className="rounded-xl bg-[#f4f8fd] border-l-4 border-[#f73e5d] p-4 mb-2">
                <p className="text-sm sm:text-base italic text-slate-700 mb-2">
                  &ldquo;SkillKwiz has a single purpose and that is to create
                  stakeholder value...&rdquo;
                </p>
                <footer className="text-xs font-bold text-[#00418d]">
                  — Venugopal B A, CEO, SkillKwiz
                </footer>
              </blockquote>
            </div>

            <div className="md:col-span-6 flex items-center justify-center gap-3 sm:gap-5 py-4 overflow-visible">
              <div className="relative h-56 sm:h-64 w-24 sm:w-28 animate-float-delay-2 will-change-transform">
                <Image
                  src="/images/aboutpage/about_who_we_are-0.png"
                  alt="Team collaboration"
                  fill
                  sizes="120px"
                  className="rounded-xl object-contain"
                />
              </div>
              <div className="relative h-64 sm:h-72 w-24 sm:w-28 animate-float-delay-1 will-change-transform">
                <Image
                  src="/images/aboutpage/about_who_we_are-1.png"
                  alt="Collaborative assessment team"
                  fill
                  sizes="120px"
                  className="rounded-xl object-contain"
                />
              </div>
              <div className="relative h-56 sm:h-64 w-24 sm:w-28 animate-float will-change-transform">
                <Image
                  src="/images/aboutpage/about_who_we_are-2.png"
                  alt="SkillKwiz specialists working together"
                  fill
                  sizes="120px"
                  className="rounded-xl object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="py-10 md:py-14 bg-[#f4f8fd]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-md border border-slate-200/80 overflow-hidden grid grid-cols-1 md:grid-cols-12 items-center">
            <div className="md:col-span-4 bg-[#f73e5d] p-5 flex flex-col items-center">
              <div className="relative w-full max-w-[260px] aspect-square overflow-hidden rounded-xl bg-white shadow-sm">
                <Image
                  src="/images/aboutpage/Venugopal.png"
                  alt="Venugopal B A - CEO, SkillKwiz"
                  fill
                  sizes="260px"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-3 text-center text-white">
                <p className="font-extrabold text-lg leading-tight">
                  Venugopal B A
                </p>
                <p className="text-xs font-semibold tracking-widest uppercase text-red-100">
                  CEO, SkillKwiz
                </p>
              </div>
            </div>

            <div className="md:col-span-8 p-6 sm:p-8 lg:p-10">
              <h2 className="text-2xl font-extrabold text-[#00418d] mb-4">
                Leadership
              </h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Venugopal B A, a veteran leader in the IT industry with
                experience spanning 24 years in senior leadership roles, has
                chosen to take on the mantle of leading SkillKwiz. His
                understanding of one of the key challenges faced by the services
                sector gave birth to the vision that is SkillKwiz today.
              </p>
              <p className="text-slate-700 leading-relaxed">
                With a rich background in the technology industry, he aims to
                establish SkillKwiz as an AI first and foremost company. He is
                poised to take SkillKwiz to its next level of growth by turning
                it into a company that is shaped entirely by the market it
                serves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section — Real Thumbnail & Working Play Control */}
      <section className="py-10 md:py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#00418d] mb-2">
              How SkillKwiz Works
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl mx-auto">
              Watch how structured, verified skill assessments help identify top
              talent objectively.
            </p>
          </div>

          <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-slate-900">
            <video
              ref={videoRef}
              className="h-full w-full object-contain bg-black"
              controls={isPlaying}
              preload="metadata"
              playsInline
              poster="/images/aboutpage/about_video_thumb.jpg"
              onPlay={() => setIsPlaying(true)}
              onPause={() => {
                // Keep native controls visible once started
              }}
            >
              <source
                src="/images/aboutpage/about_video.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>

            {!isPlaying && (
              <button
                type="button"
                onClick={handlePlayClick}
                aria-label="Play SkillKwiz overview video"
                className="group absolute inset-0 flex items-center justify-center bg-slate-900/20 hover:bg-slate-900/30 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-[#00418d]"
              >
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#00418d]/95 text-white shadow-2xl ring-4 ring-white/80 group-hover:scale-110 group-hover:bg-[#f73e5d] transition-all duration-300">
                  <Play className="h-9 w-9 ml-1 fill-current" />
                </span>
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
