import Image from "next/image";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-10 md:py-14 bg-white overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6">
          {/* Left Side Stacked Animated Cards */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-full max-w-[300px] h-[290px] sm:h-[320px]">
              <div className="absolute top-2 left-0 w-[64%] h-[88%] rounded-xl transition-transform duration-500 ease-out hover:-translate-y-2 hover:scale-[1.03] z-10 animate-float will-change-transform">
                <Image
                  src="/images/homepage/skills_1.png"
                  alt="Professional completing an assessment at a workstation"
                  fill
                  sizes="(max-width: 1024px) 200px, 220px"
                  className="object-contain drop-shadow-lg"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-[64%] h-[88%] rounded-xl transition-transform duration-500 ease-out hover:-translate-y-2 hover:scale-[1.03] animate-float-delay-1 will-change-transform">
                <Image
                  src="/images/homepage/skills_2.png"
                  alt="Professional in a modern technology environment"
                  fill
                  sizes="(max-width: 1024px) 200px, 220px"
                  className="object-contain drop-shadow-lg"
                />
              </div>
            </div>
          </div>

          {/* Center Copy */}
          <div className="lg:col-span-4 text-center px-2">
            <span className="inline-block rounded-full bg-[#e8f1fb] px-3.5 py-1 text-xs font-bold tracking-wider text-[#00418d] mb-3">
              ASSESSMENTS IN SECURE CENTERS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#00418d] leading-tight mb-4">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-3">
              SkillKwiz seeks to benchmark people&apos;s skills in their chosen
              profession. We conduct skill testing in secure centers with
              candidate authentication.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Verified skill reports are available to you instantly—eliminating
              the need for lengthy technical interviews.
            </p>
          </div>

          {/* Right Side Stacked Animated Cards */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-full max-w-[300px] h-[290px] sm:h-[320px]">
              <div className="absolute top-2 left-0 w-[64%] h-[88%] rounded-xl transition-transform duration-500 ease-out hover:-translate-y-2 hover:scale-[1.03] z-10 animate-float-delay-2 will-change-transform">
                <Image
                  src="/images/homepage/skills_3.png"
                  alt="Candidate writing notes during a digital evaluation"
                  fill
                  sizes="(max-width: 1024px) 200px, 220px"
                  className="object-contain drop-shadow-lg"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-[64%] h-[88%] rounded-xl transition-transform duration-500 ease-out hover:-translate-y-2 hover:scale-[1.03] animate-float will-change-transform">
                <Image
                  src="/images/homepage/skills_4.png"
                  alt="Business professional reviewing analytics on screen"
                  fill
                  sizes="(max-width: 1024px) 200px, 220px"
                  className="object-contain drop-shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
