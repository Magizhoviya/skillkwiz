"use client";

import React, { useState } from "react";
import { MapPin, Mail, Phone, Download, Send } from "lucide-react";
import { useUI } from "@/contexts/ui-context";

export default function ContactPage() {
  const { showThankYou } = useUI();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      next.message = "Please enter a message (at least 10 characters).";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const sender = name.trim();
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setErrors({});

    showThankYou({
      title: "Thank You for Reaching Out!",
      message: `Thanks, ${sender}. Your inquiry has been validated successfully.`,
      note: "Demo Mode Notice: No email backend is connected in this static deployment. For real inquiries, please email info@skillkwiz.com or call +91-9740377330.",
      buttonText: "Close",
    });
  };

  return (
    <div className="bg-[#f4f8fd]">
      {/* Header Banner */}
      <section className="bg-gradient-to-r from-[#00418d] to-[#335f92] text-white py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">
            Contact SkillKwiz
          </h1>
          <p className="text-sm sm:text-base text-blue-100 max-w-xl mx-auto">
            Have questions about skill assessments, testing centers, or
            enterprise plans? Reach out to our team.
          </p>
        </div>
      </section>

      <section className="py-10 md:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Details + Sample Downloads */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-white p-6 shadow-md border border-slate-200/80">
              <h2 className="text-xl font-bold text-[#00418d] mb-4">
                Office Information
              </h2>
              <div className="space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#f73e5d] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">Address</p>
                    <p>5th Block, Jayanagar, Bangalore 560041</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-[#f73e5d] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">Email</p>
                    <a
                      href="mailto:info@skillkwiz.com"
                      className="text-[#00418d] hover:underline"
                    >
                      info@skillkwiz.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#f73e5d] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">Phone</p>
                    <a
                      href="tel:+919740377330"
                      className="text-[#00418d] hover:underline"
                    >
                      +91-9740377330
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-md border border-slate-200/80">
              <h2 className="text-lg font-bold text-[#00418d] mb-3">
                Sample Downloads
              </h2>
              <div className="space-y-2.5 text-sm">
                <a
                  href="/downloads/skillkwiz-sample-report.pdf"
                  download="skillkwiz-sample-report.pdf"
                  className="flex items-center gap-2 text-[#00418d] font-medium hover:underline"
                >
                  <Download className="h-4 w-4" />
                  Sample Candidate Skill Report (PDF)
                </a>
                <a
                  href="/downloads/skillkwiz-sales-brochure.pdf"
                  download="skillkwiz-sales-brochure.pdf"
                  className="flex items-center gap-2 text-[#00418d] font-medium hover:underline"
                >
                  <Download className="h-4 w-4" />
                  Sales Brochure (Sample PDF)
                </a>
                <a
                  href="/downloads/skillkwiz-resources-guide.pdf"
                  download="skillkwiz-resources-guide.pdf"
                  className="flex items-center gap-2 text-[#00418d] font-medium hover:underline"
                >
                  <Download className="h-4 w-4" />
                  Resources Guide (Sample PDF)
                </a>
                <a
                  href="/downloads/skillkwiz-investor-overview.pdf"
                  download="skillkwiz-investor-overview.pdf"
                  className="flex items-center gap-2 text-[#00418d] font-medium hover:underline"
                >
                  <Download className="h-4 w-4" />
                  Investor Overview (Sample PDF)
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white p-6 sm:p-8 shadow-md border border-slate-200/80">
              <h2 className="text-2xl font-bold text-[#00418d] mb-1">
                Send Us a Message
              </h2>
              <p className="text-xs text-slate-500 mb-6">
                Frontend preview form — validates locally without sending an
                external email.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#00418d] ${
                        errors.name ? "border-red-500" : "border-slate-200"
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#00418d] ${
                        errors.email ? "border-red-500" : "border-slate-200"
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Subject (Optional)
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="How can we help?"
                    className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#00418d]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message here..."
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#00418d] ${
                      errors.message ? "border-red-500" : "border-slate-200"
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f73e5d] px-7 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#e12f4e] transition-colors"
                >
                  <Send className="h-4 w-4" />
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
