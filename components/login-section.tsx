"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { Play, X, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useUI } from "@/contexts/ui-context";

export default function LoginSection() {
  const { showThankYou } = useUI();
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [infoNote, setInfoNote] = useState<string | null>(null);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const validate = () => {
    const next: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (authMode === "signup" && name.trim().length < 2) {
      next.name = "Please enter your full name (at least 2 characters).";
    }
    if (!emailRegex.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (password.length < 8) {
      next.password = "Password must be at least 8 characters.";
    } else if (
      authMode === "signup" &&
      (!/[A-Za-z]/.test(password) || !/\d/.test(password))
    ) {
      next.password = "Include at least one letter and one number.";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInfoNote(null);
    if (!validate()) return;

    const cleanEmail = email.trim();
    const cleanName = name.trim();
    setName("");
    setEmail("");
    setPassword("");
    setErrors({});

    if (authMode === "signup") {
      showThankYou({
        title: "Thank You for Signing Up!",
        message: `Welcome, ${cleanName}. Your registration details for ${cleanEmail} passed validation.`,
        note: "Demo Mode Notice: No backend server is connected yet, so no account was stored remotely.",
        buttonText: "Done",
      });
    } else {
      showThankYou({
        title: "Thank You!",
        message: `Sign-in details for ${cleanEmail} were validated successfully.`,
        note: "Demo Mode Notice: Live authentication requires backend integration. Visit the Services page to explore the interactive portal preview.",
        buttonText: "Close",
      });
    }
  };

  const closeVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setVideoModalOpen(false);
  };

  return (
    <section className="py-12 md:py-16 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2">
          {/* Left Side — Professional Light-Themed Skill Assessment Visual + Working Video Trigger */}
          <div className="bg-[#f4f8fd] p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div>
              <span className="inline-block rounded-full bg-white border border-[#c3dfff] px-3 py-1 text-[11px] font-bold tracking-wider text-[#00418d] mb-2">
                SKILL ASSESSMENT LIBRARY
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#00418d] mb-2">
                Accurate, Verified Skill Insights
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Benchmark technical, professional, and soft skills with
                structured assessments designed for confident hiring decisions.
              </p>
            </div>

            <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-white border border-slate-200/80 shadow-sm">
              <Image
                src="/images/homepage/skill-assessment-light.jpg"
                alt="Modern light-themed Skill Assessment analytics dashboard"
                fill
                sizes="(max-width: 768px) 100vw, 480px"
                className="object-cover"
              />
            </div>

            <button
              type="button"
              onClick={() => setVideoModalOpen(true)}
              className="inline-flex items-center justify-center gap-2.5 self-start rounded-full bg-white border border-[#00418d]/25 px-4 py-2 text-xs sm:text-sm font-semibold text-[#00418d] shadow-sm hover:bg-[#00418d] hover:text-white transition-colors"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f73e5d] text-white">
                <Play className="h-3 w-3 ml-0.5 fill-current" />
              </span>
              Watch SkillKwiz Overview Video
            </button>
          </div>

          {/* Right Side — Sign In / Sign Up Panel */}
          <div className="bg-[#00418d] p-6 sm:p-8 flex items-center">
            <div className="w-full">
              {/* Mode Toggle */}
              <div className="mb-5 grid grid-cols-2 rounded-lg bg-white/15 p-1">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("signin");
                    setErrors({});
                    setInfoNote(null);
                  }}
                  className={`rounded-md py-2 text-sm font-semibold transition-all ${
                    authMode === "signin"
                      ? "bg-white text-[#00418d] shadow-sm"
                      : "text-blue-100 hover:text-white"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("signup");
                    setErrors({});
                    setInfoNote(null);
                  }}
                  className={`rounded-md py-2 text-sm font-semibold transition-all ${
                    authMode === "signup"
                      ? "bg-white text-[#00418d] shadow-sm"
                      : "text-blue-100 hover:text-white"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <h3 className="text-xl font-bold text-white mb-1">
                {authMode === "signin"
                  ? "Sign in to SkillKwiz"
                  : "Create your SkillKwiz account"}
              </h3>
              <p className="text-xs text-blue-100 mb-5">
                {authMode === "signin"
                  ? "Access your assessment portal preview."
                  : "Register with your name, email, and password (demo validation)."}
              </p>

              {infoNote && (
                <div className="mb-4 flex items-start gap-2 rounded-lg bg-white/15 border border-white/25 px-3 py-2 text-xs text-white">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#f6c648]" />
                  <span>{infoNote}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                {authMode === "signup" && (
                  <div>
                    <label
                      htmlFor="home-auth-name"
                      className="sr-only"
                    >
                      Full Name
                    </label>
                    <input
                      id="home-auth-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name"
                      className={`w-full rounded-lg bg-white/95 text-slate-900 placeholder-slate-500 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#f6c648] ${
                        errors.name ? "ring-2 ring-[#f73e5d]" : ""
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-[#ffd2d9]">{errors.name}</p>
                    )}
                  </div>
                )}

                <div>
                  <label htmlFor="home-auth-email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="home-auth-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className={`w-full rounded-lg bg-white/95 text-slate-900 placeholder-slate-500 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#f6c648] ${
                      errors.email ? "ring-2 ring-[#f73e5d]" : ""
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#ffd2d9]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="home-auth-password" className="sr-only">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="home-auth-password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={
                        authMode === "signup"
                          ? "Password (min 8 chars, letter & number)"
                          : "Password"
                      }
                      className={`w-full rounded-lg bg-white/95 text-slate-900 placeholder-slate-500 px-3.5 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#f6c648] ${
                        errors.password ? "ring-2 ring-[#f73e5d]" : ""
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-xs text-[#ffd2d9]">
                      {errors.password}
                    </p>
                  )}
                </div>

                {authMode === "signin" && (
                  <div className="flex items-center justify-between text-xs text-blue-100">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="h-3.5 w-3.5 rounded" />
                      Remember me
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setInfoNote(
                          "Password reset requires backend email integration. Switch to Sign Up to test the demo form."
                        )
                      }
                      className="text-white hover:text-[#f6c648] hover:underline"
                    >
                      Forgot Password?
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#f73e5d] py-2.5 text-sm font-semibold text-white shadow-md hover:bg-[#e12f4e] transition-colors"
                >
                  {authMode === "signin" ? "Sign In" : "Create Account"}
                </button>

                <p className="text-center text-xs text-blue-100 pt-1">
                  {authMode === "signin" ? (
                    <>
                      New to SkillKwiz?{" "}
                      <button
                        type="button"
                        onClick={() => {
                          setAuthMode("signup");
                          setErrors({});
                        }}
                        className="font-semibold text-[#f6c648] hover:underline"
                      >
                        Sign Up
                      </button>
                    </>
                  ) : (
                    <>
                      Already have an account?{" "}
                      <button
                        type="button"
                        onClick={() => {
                          setAuthMode("signin");
                          setErrors({});
                        }}
                        className="font-semibold text-[#f6c648] hover:underline"
                      >
                        Sign In
                      </button>
                    </>
                  )}
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Video Preview Modal */}
      {videoModalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label="SkillKwiz Overview Video"
          onClick={closeVideo}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl bg-black overflow-hidden shadow-2xl border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeVideo}
              aria-label="Close video"
              className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white hover:bg-[#f73e5d] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            <video
              ref={videoRef}
              className="w-full max-h-[80vh] aspect-video bg-black"
              controls
              autoPlay
              playsInline
              poster="/images/aboutpage/about_video_thumb.jpg"
            >
              <source src="/images/aboutpage/about_video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}
    </section>
  );
}
