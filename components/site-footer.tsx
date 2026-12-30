import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#003b8e] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Us Column */}
          <div>
            <div className="inline-flex items-center rounded-lg bg-white px-3 py-1.5 mb-4">
              <Image
                src="/images/skillkwizz_logo.png"
                alt="SkillKwiz"
                width={130}
                height={34}
                className="h-7 w-auto object-contain"
              />
            </div>
            <h3 className="text-base font-semibold mb-2">About Us</h3>
            <p className="text-sm text-blue-100 leading-relaxed mb-4">
              SkillKwiz is at the forefront of transforming recruitment with
              innovative assessment solutions and best-in-class support.
            </p>
            <div className="text-sm flex items-center gap-2">
              <Link href="/contact" className="text-[#f6c648] hover:underline">
                Contact
              </Link>
              <span className="text-blue-300">|</span>
              <a
                href="/downloads/skillkwiz-sales-brochure.pdf"
                download="skillkwiz-sales-brochure.pdf"
                className="text-[#f6c648] hover:underline"
              >
                Sales Brochure
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-base font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-blue-100">
              <li>
                <Link href="/" className="hover:text-white hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white hover:underline">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white hover:underline">
                  Blog
                </Link>
              </li>
              <li>
                <a
                  href="/downloads/skillkwiz-resources-guide.pdf"
                  download="skillkwiz-resources-guide.pdf"
                  className="hover:text-white hover:underline"
                >
                  Resources (Sample PDF)
                </a>
              </li>
              <li>
                <a
                  href="/downloads/skillkwiz-investor-overview.pdf"
                  download="skillkwiz-investor-overview.pdf"
                  className="hover:text-white hover:underline"
                >
                  Investors (Sample PDF)
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info Column */}
          <div>
            <h3 className="text-base font-semibold mb-4">Contact Info</h3>
            <div className="space-y-2 text-sm text-blue-100">
              <p>
                <span className="block">Address: 5th Block,</span>
                <span className="block">Jayanagar, Bangalore 560041</span>
              </p>
              <p>
                Email:{" "}
                <a
                  href="mailto:info@skillkwiz.com"
                  className="text-white hover:underline"
                >
                  info@skillkwiz.com
                </a>
              </p>
              <p>
                Phone:{" "}
                <a
                  href="tel:+919740377330"
                  className="text-white hover:underline"
                >
                  +91-9740377330
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-blue-700/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-xs text-blue-100 text-center">
          Copyright © 2025 SkillKwiz. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
