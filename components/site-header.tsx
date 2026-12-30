"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useUI } from "@/contexts/ui-context";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const { openSignup } = useUI();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-[72px] items-center justify-between gap-4">
          {/* Original SkillKwiz Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d] rounded-md"
            aria-label="SkillKwiz Home"
          >
            <Image
              src="/images/skillkwizz_logo.png"
              alt="SkillKwiz - How much do you know?"
              width={185}
              height={48}
              priority
              className="h-10 sm:h-11 md:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center gap-1 lg:gap-2"
            aria-label="Main navigation"
          >
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-3 lg:px-4 py-2 text-sm lg:text-[15px] font-medium transition-colors rounded-md ${
                    isActive
                      ? "text-[#00418d] font-semibold"
                      : "text-slate-700 hover:text-[#00418d] hover:bg-slate-50"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-3 right-3 bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#f73e5d] to-[#f6c648] transition-transform duration-300 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => openSignup("signin")}
              className="px-4 py-2 text-sm font-semibold text-[#00418d] rounded-full border border-[#00418d]/25 hover:border-[#00418d] hover:bg-[#f4f8fd] transition-colors"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => openSignup("signup")}
              className="px-5 py-2 text-sm font-semibold text-white bg-[#f73e5d] rounded-full shadow-sm hover:bg-[#e12f4e] transition-colors"
            >
              Sign Up
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => openSignup("signup")}
              className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#f73e5d] rounded-full shadow-sm hover:bg-[#e12f4e] transition-colors"
            >
              Sign Up
            </button>
            <button
              type="button"
              className="p-2 rounded-lg text-[#00418d] hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#00418d]"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <nav
          className="md:hidden border-t border-slate-200 bg-white shadow-lg"
          aria-label="Mobile navigation"
        >
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#f4f8fd] text-[#00418d] font-semibold"
                      : "text-slate-700 hover:bg-slate-50 hover:text-[#00418d]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-2 mt-1 border-t border-slate-100 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  openSignup("signin");
                }}
                className="py-2.5 text-sm font-semibold text-[#00418d] rounded-lg border border-[#00418d]/30 hover:bg-[#f4f8fd]"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  openSignup("signup");
                }}
                className="py-2.5 text-sm font-semibold text-white bg-[#f73e5d] rounded-lg hover:bg-[#e12f4e]"
              >
                Sign Up
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
