"use client";

import type React from "react";
import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, User, Briefcase, AlertCircle } from "lucide-react";
import { useUI } from "@/contexts/ui-context";

interface LoginFormProps {
  onLogin: (userType: "employer" | "employee") => void;
}

export default function LoginForm({ onLogin }: LoginFormProps) {
  const { openSignup } = useUI();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState<"employer" | "employee">("employee");
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    onLogin(userType);
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-bold text-center mb-1">Login</h1>
      <p className="text-center text-blue-100 text-sm mb-6">
        Sign in to preview the {userType === "employer" ? "Employer" : "Employee"} portal
      </p>

      {notice && (
        <div className="mb-4 flex items-start gap-2 rounded-lg bg-white/15 border border-white/25 px-3 py-2.5 text-xs text-white">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#f6c648]" />
          <span>{notice}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* User Type Selection */}
        <div className="grid grid-cols-2 gap-3 mb-2">
          <button
            type="button"
            onClick={() => setUserType("employee")}
            className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-semibold text-white transition-all ${
              userType === "employee"
                ? "bg-[#00418d] ring-2 ring-[#f6c648] shadow"
                : "bg-white/15 hover:bg-white/25"
            }`}
          >
            <User className="h-4 w-4" />
            Employee
          </button>
          <button
            type="button"
            onClick={() => setUserType("employer")}
            className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-semibold text-white transition-all ${
              userType === "employer"
                ? "bg-[#00418d] ring-2 ring-[#f6c648] shadow"
                : "bg-white/15 hover:bg-white/25"
            }`}
          >
            <Briefcase className="h-4 w-4" />
            Employer
          </button>
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="service-email" className="block text-sm font-medium mb-1.5">
            Email
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Mail className="w-4 h-4 text-slate-400" />
            </div>
            <input
              id="service-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full bg-slate-900/60 border border-white/20 rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
              required
            />
          </div>
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="service-password" className="block text-sm font-medium mb-1.5">
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Lock className="w-4 h-4 text-slate-400" />
            </div>
            <input
              id="service-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full bg-slate-900/60 border border-white/20 rounded-lg pl-9 pr-10 py-2.5 text-sm text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
              required
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-300 hover:text-white"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Forgot Password */}
        <div className="text-right">
          <button
            type="button"
            onClick={() =>
              setNotice(
                "Password reset emails require a connected backend service. Enter any valid email and password to preview the demo portal."
              )
            }
            className="text-[#f6c648] hover:underline text-xs font-medium"
          >
            Forgot Password?
          </button>
        </div>

        {/* Login Button */}
        <button
          type="submit"
          className="w-full py-2.5 rounded-lg bg-[#f73e5d] hover:bg-[#e12f4e] text-white font-semibold text-sm shadow transition-colors"
        >
          Login (Demo Preview)
        </button>

        {/* Sign Up Link */}
        <div className="text-center pt-1">
          <p className="text-blue-100 text-xs">
            Don&apos;t have an account?{" "}
            <button
              type="button"
              onClick={() => openSignup("signup")}
              className="text-[#f6c648] font-semibold hover:underline"
            >
              Sign Up
            </button>
          </p>
        </div>
      </form>
    </div>
  );
}
