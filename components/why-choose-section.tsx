import Link from "next/link";

const FEATURES = [
  {
    title: "Skill Library",
    description:
      "Access our extensive library of over 3,000 skill assessments covering technical, professional, and soft skills. Pick and choose the skill sets that matter most to your roles.",
    gif: "/images/homepage/books.gif",
    alt: "Skill Library animation",
    tiltClass: "lg:-rotate-3 lg:hover:rotate-0",
  },
  {
    title: "Secure Testing",
    description:
      "Our testing is done in secure, content-aware centers around the world. Candidates are authenticated with government-approved IDs and multi-layer verification displayed on reports.",
    gif: "/images/homepage/guard.gif",
    alt: "Secure Testing animation",
    tiltClass: "lg:scale-[1.04] lg:z-20",
  },
  {
    title: "Flexible Pricing",
    description:
      "Our pricing model is designed to scale with your needs. Pay per report with our credit-based system, or subscribe to plans that offer unlimited testing and custom features.",
    gif: "/images/homepage/dollar.gif",
    alt: "Flexible Pricing animation",
    tiltClass: "lg:rotate-3 lg:hover:rotate-0",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="relative py-12 md:py-16 text-white overflow-hidden bg-[#001d4f]">
      {/* Background Banner Layers */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          className="h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#001b4d]/75 via-[#00286b]/55 to-[#001b4d]/90" />
        {/* Globe Animation Layer */}
        <div className="absolute bottom-[-8%] left-1/2 -translate-x-1/2 w-[560px] max-w-[90vw] opacity-40">
          <img
            src="/images/homepage/home_globe.gif"
            alt=""
            className="w-full h-auto object-contain"
          />
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">
            Why Choose{" "}
            <span>
              Skill<span className="text-[#f73e5d]">Kwiz</span>
            </span>{" "}
            ?
          </h2>
          <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
            Discover our unique value propositions designed to enhance your
            recruitment strategy. Experience the difference SkillKwiz can make
            in your organization.
          </p>
        </div>

        {/* Responsive Animated Cards (Zero Overlap / Zero Clipping) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-12 py-2">
          {FEATURES.map((item) => (
            <div
              key={item.title}
              className={`bg-white rounded-2xl p-6 sm:p-7 text-slate-800 shadow-xl border border-white/60 flex flex-col items-center text-center transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-2xl will-change-transform ${item.tiltClass}`}
            >
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#e8f1fb] ring-4 ring-[#c3dfff]/40 overflow-hidden shrink-0">
                <img
                  src={item.gif}
                  alt={item.alt}
                  className="h-16 w-16 object-contain"
                />
              </div>
              <h3 className="text-xl font-bold text-[#00418d] mb-3">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center max-w-2xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-bold mb-3">
            Join the Talent Revolution
          </h3>
          <p className="text-sm sm:text-base text-blue-100 mb-6">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center rounded-full bg-[#f6c648] px-8 py-3 text-sm font-bold text-[#00286b] shadow-md hover:bg-[#fbd462] transition-colors"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
