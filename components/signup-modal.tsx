"use client";

import React, { useEffect, useState } from "react";
import { X, Eye, EyeOff, User, Mail, Lock, Briefcase, AlertCircle } from "lucide-react";
import Image from "next/image";
import type { ThankYouOptions } from "@/contexts/ui-context";

interface SignupModalProps {
  isOpen: boolean;
  initialMode?: "signup" | "signin";
  onClose: () => void;
  onSuccess: (options: ThankYouOptions) => void;
}

export default function SignupModal({
  isOpen,
  initialMode = "signup",
  onClose,
  onSuccess,
}: SignupModalProps) {
  const [mode, setMode] = useState<"signup" | "signin">(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState<"candidate" | "employer">("candidate");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    setMode(initialMode);
    setErrors({});
    setNotice(null);
  }, [initialMode, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const next: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (mode === "signup") {
      if (name.trim().length < 2) {
        next.name = "Please enter your full name (at least 2 characters).";
      }
    }

    if (!emailRegex.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }

    if (password.length < 8) {
      next.password = "Password must be at least 8 characters long.";
    } else if (mode === "signup" && (!/[A-Za-z]/.test(password) || !/\d/.test(password))) {
      next.password = "Include at least one letter and one number.";
    }

    if (mode === "signup" && password !== confirmPassword) {
      next.confirmPassword = "Passwords do not match.";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setErrors({});
    setNotice(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    if (!validate()) return;

    const submittedName = name.trim() || email.split("@")[0];
    const submittedEmail = email.trim();
    const submittedMode = mode;
    const submittedRole = role;

    resetForm();

    if (submittedMode === "signup") {
      onSuccess({
        title: "Thank You for Signing Up!",
        message: `Welcome, ${submittedName}. Your ${
          submittedRole === "employer" ? "Employer" : "Candidate"
        } registration details for ${submittedEmail} passed validation.`,
        note: "Demo Mode Notice: No backend authentication server is connected in this static preview, so no account was created on a remote database.",
        buttonText: "Done",
      });
    } else {
      onSuccess({
        title: "Form Validated (Demo Mode)",
        message: `Sign-in details for ${submittedEmail} passed client-side validation.`,
        note: "Demo Mode Notice: Live authentication requires backend integration. Visit the Services page to explore the interactive Candidate and Employer portal preview.",
        buttonText: "Close",
      });
    }
  };

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 overflow-y-auto animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="signup-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-white shadow-2xl border border-slate-100 overflow-hidden my-auto animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-[#00418d] via-[#f73e5d] to-[#f6c648]" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close signup dialog"
          className="absolute right-4 top-5 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-[#00418d]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="p-6 sm:p-7">
          <div className="mb-4 flex items-center justify-center">
            <Image
              src="/images/skillkwizz_logo.png"
              alt="SkillKwiz"
              width={160}
              height={42}
              className="h-10 w-auto object-contain"
            />
          </div>

          <div className="mb-5 flex rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setErrors({});
                setNotice(null);
              }}
              className={`flex-1 rounded-md py-2 text-sm font-semibold transition-all ${
                mode === "signup"
                  ? "bg-[#00418d] text-white shadow-sm"
                  : "text-slate-600 hover:text-[#00418d]"
              }`}
            >
              Sign Up
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("signin");
                setErrors({});
                setNotice(null);
              }}
              className={`flex-1 rounded-md py-2 text-sm font-semibold transition-all ${
                mode === "signin"
                  ? "bg-[#00418d] text-white shadow-sm"
                  : "text-slate-600 hover:text-[#00418d]"
              }`}
            >
              Sign In
            </button>
          </div>

          <h2
            id="signup-modal-title"
            className="text-xl font-bold text-slate-900 text-center mb-1"
          >
            {mode === "signup" ? "Create Your SkillKwiz Account" : "Sign In to SkillKwiz"}
          </h2>
          <p className="text-xs text-slate-500 text-center mb-5">
            {mode === "signup"
              ? "Frontend preview form — validates locally without a backend database."
              : "Enter your credentials to validate the sign-in flow (demo preview)."}
          </p>

          {notice && (
            <div className="mb-4 flex items-start gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2.5 text-xs text-[#00418d]">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{notice}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            {mode === "signup" && (
              <>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Account Type
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setRole("candidate")}
                      className={`flex items-center justify-center gap-1.5 rounded-lg border py-2 text-xs font-semibold transition-colors ${
                        role === "candidate"
                          ? "border-[#00418d] bg-[#f4f8fd] text-[#00418d]"
                          : "border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <User className="h-3.5 w-3.5" />
                      Candidate
                    </button>
                    <button
                      type="button"
                      onClick={() => setRole("employer")}
                      className={`flex items-center justify-center gap-1.5 rounded-lg border py-2 text-xs font-semibold transition-colors ${
                        role === "employer"
                          ? "border-[#00418d] bg-[#f4f8fd] text-[#00418d]"
                          : "border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <Briefcase className="h-3.5 w-3.5" />
                      Employer
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="modal-name"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      id="modal-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      className={`w-full rounded-lg border bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00418d] ${
                        errors.name ? "border-red-500" : "border-slate-200"
                      }`}
                    />
                  </div>
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                  )}
                </div>
              </>
            )}

            <div>
              <label
                htmlFor="modal-email"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="modal-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={`w-full rounded-lg border bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00418d] ${
                    errors.email ? "border-red-500" : "border-slate-200"
                  }`}
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-red-600">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="modal-password"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="modal-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={mode === "signup" ? "Min 8 chars, letter & number" : "Enter your password"}
                  className={`w-full rounded-lg border bg-white py-2.5 pl-9 pr-10 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00418d] ${
                    errors.password ? "border-red-500" : "border-slate-200"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-red-600">{errors.password}</p>
              )}
            </div>

            {mode === "signup" && (
              <div>
                <label
                  htmlFor="modal-confirm-password"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="modal-confirm-password"
                    type={showConfirm ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    className={`w-full rounded-lg border bg-white py-2.5 pl-9 pr-10 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00418d] ${
                      errors.confirmPassword ? "border-red-500" : "border-slate-200"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((v) => !v)}
                    aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="mt-1 text-xs text-red-600">{errors.confirmPassword}</p>
                )}
              </div>
            )}

            {mode === "signin" && (
              <div className="text-right">
                <button
                  type="button"
                  onClick={() =>
                    setNotice(
                      "Password reset emails require a connected backend service. Please switch to Sign Up to test the demo form."
                    )
                  }
                  className="text-xs font-medium text-[#00418d] hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-[#f73e5d] py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#e12f4e] transition-colors focus:outline-none focus:ring-2 focus:ring-[#f73e5d] focus:ring-offset-2"
            >
              {mode === "signup" ? "Create Account" : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
