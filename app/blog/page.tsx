"use client";

import Image from "next/image";
import { useState } from "react";
import { Download, CheckCircle2 } from "lucide-react";

interface BlogArticle {
  img: string;
  alt: string;
  title: string;
  subtitle: string;
  file: string;
}

const FEATURED_POSTS: BlogArticle[] = [
  {
    img: "/images/blogpage/1.png",
    alt: "Upskilling in today's job market",
    title: "The Importance of Upskilling in Today's Job Market",
    subtitle: "Why Upskilling Matters in 2025",
    file: "why-upskilling-matters-2025.pdf",
  },
  {
    img: "/images/blogpage/2.png",
    alt: "Gamified learning and skill retention",
    title: "How Gamified Learning Enhances Skill Retention",
    subtitle: "The Psychology Behind Gamification",
    file: "psychology-behind-gamification.pdf",
  },
  {
    img: "/images/blogpage/3.png",
    alt: "Soft skills vs hard skills",
    title: "Soft Skills vs. Hard Skills: What Matters More?",
    subtitle: "The Difference Between Soft and Hard Skills",
    file: "soft-vs-hard-skills.pdf",
  },
];

const SECONDARY_POSTS: BlogArticle[] = [
  {
    img: "/images/blogpage/4.png",
    alt: "Top tech skills",
    title: "Top 10 Tech Skills That Can Land You a High-Paying Job",
    subtitle: "Why Tech Skills Are Essential in 2025",
    file: "top-10-tech-skills-2025.pdf",
  },
  {
    img: "/images/blogpage/5.png",
    alt: "Learning motivation",
    title: "How to Stay Motivated While Learning New Skills",
    subtitle: "Why Motivation Is Key to Skill Development",
    file: "staying-motivated-learning.pdf",
  },
];

const KNOWLEDGE_ARTICLES: BlogArticle[] = [
  {
    img: "/images/blogpage/6.png",
    alt: "Online learning",
    title: "The Future of Online Learning",
    subtitle: "Trends to Watch in 2025",
    file: "skillkwiz-resources-guide.pdf",
  },
  {
    img: "/images/blogpage/7.png",
    alt: "Career skills",
    title: "5 Essential Skills to Boost Your Career in 2025",
    subtitle: "Trends to Watch in 2025",
    file: "why-upskilling-matters-2025.pdf",
  },
  {
    img: "/images/blogpage/8.png",
    alt: "Gamification",
    title: "How Gamification Enhances Learning & Engagement",
    subtitle: "Trends to Watch in 2025",
    file: "psychology-behind-gamification.pdf",
  },
  {
    img: "/images/blogpage/1.png",
    alt: "Career boost",
    title: "Building Verified Career Credentials",
    subtitle: "Trends to Watch in 2025",
    file: "skillkwiz-sample-report.pdf",
  },
  {
    img: "/images/blogpage/4.png",
    alt: "Microlearning",
    title: "The Power of Microlearning",
    subtitle: "Trends to Watch in 2025",
    file: "staying-motivated-learning.pdf",
  },
  {
    img: "/images/blogpage/2.png",
    alt: "Learning revolution",
    title: "Revolutionizing the Way We Learn",
    subtitle: "Trends to Watch in 2025",
    file: "top-10-tech-skills-2025.pdf",
  },
];

export default function BlogPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [lastDownloaded, setLastDownloaded] = useState<string | null>(null);

  const handleDownloadClick = (title: string) => {
    setLastDownloaded(title);
    setTimeout(() => setLastDownloaded(null), 4000);
  };

  return (
    <div className="bg-white">
      {/* Page Header Band */}
      <section className="bg-gradient-to-r from-[#00418d] to-[#335f92] text-white py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold tracking-wider text-[#f6c648] mb-3">
            SKILLKWIZ INSIGHTS & RESOURCES
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            Mastering Knowledge &amp; Growth
          </h1>
          <p className="text-sm sm:text-base text-blue-100 max-w-2xl mx-auto">
            In a world of constant change, continuous learning is the key to
            success. Click any article or blue resource link below to download a
            sample PDF guide.
          </p>
        </div>
      </section>

      {/* Download Toast Feedback */}
      {lastDownloaded && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-[#00418d] text-white px-4 py-3 text-xs sm:text-sm shadow-xl border border-white/20 animate-scale-in">
          <CheckCircle2 className="h-4 w-4 text-[#f6c648] shrink-0" />
          <span>Downloading sample PDF: {lastDownloaded}</span>
        </div>
      )}

      <section className="py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Indicators */}
          <div className="flex justify-center gap-2 mb-8">
            {FEATURED_POSTS.map((_, index) => (
              <div
                key={index}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  hoveredIndex === index
                    ? "w-24 sm:w-40 bg-[#00418d]"
                    : "w-14 sm:w-20 bg-[#c3dfff]"
                }`}
              />
            ))}
          </div>

          {/* Featured Blog Posts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {FEATURED_POSTS.map((post, index) => (
              <a
                key={post.title}
                href={`/downloads/${post.file}`}
                download={post.file}
                onClick={() => handleDownloadClick(post.file)}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={post.img}
                    alt={post.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <h2 className="text-lg font-bold text-slate-900 group-hover:text-[#00418d] transition-colors mb-2">
                    {post.title}
                  </h2>
                  <div className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[#00418d] group-hover:underline">
                    <Download className="h-4 w-4 shrink-0" />
                    <span>{post.subtitle}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Secondary Blog Posts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {SECONDARY_POSTS.map((post) => (
              <a
                key={post.title}
                href={`/downloads/${post.file}`}
                download={post.file}
                onClick={() => handleDownloadClick(post.file)}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={post.img}
                    alt={post.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h2 className="text-xl font-bold text-slate-900 group-hover:text-[#00418d] transition-colors mb-2">
                    {post.title}
                  </h2>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00418d] group-hover:underline">
                    <Download className="h-4 w-4 shrink-0" />
                    {post.subtitle}
                  </span>
                </div>
              </a>
            ))}
          </div>

          {/* Knowledge Articles */}
          <div>
            <div className="mb-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#00418d] mb-2">
                Knowledge Library
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
                Knowledge is the foundation of growth. Embrace new ideas,
                sharpen your skills, and download sample guides to explore
                SkillKwiz insights.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {KNOWLEDGE_ARTICLES.map((article) => (
                <a
                  key={article.title}
                  href={`/downloads/${article.file}`}
                  download={article.file}
                  onClick={() => handleDownloadClick(article.file)}
                  className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-[#f4f8fd]/50 hover:bg-white p-3.5 shadow-sm hover:shadow-md transition-all"
                >
                  <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-lg overflow-hidden bg-slate-100">
                    <Image
                      src={article.img}
                      alt={article.alt}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-[#00418d] mb-1 inline-flex items-center gap-1">
                      <Download className="h-3.5 w-3.5" />
                      {article.subtitle} (Sample PDF)
                    </p>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-[#00418d] group-hover:underline transition-colors">
                      {article.title}
                    </h3>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
