"use client";

import { useState } from "react";
import { Upload } from "lucide-react";

interface EmployeeRegistrationProps {
  onNext: () => void;
}

export default function EmployeeRegistration({
  onNext,
}: EmployeeRegistrationProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [resumeName, setResumeName] = useState<string | null>(null);
  const [emailOtpNotice, setEmailOtpNotice] = useState(false);
  const [phoneOtpNotice, setPhoneOtpNotice] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = () => {
    if (!firstName.trim()) {
      setError("Please enter your first name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    onNext();
  };

  const handleReset = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setResumeName(null);
    setEmailOtpNotice(false);
    setPhoneOtpNotice(false);
    setError(null);
  };

  return (
    <div className="text-white">
      <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6">
        Employee Registration
      </h1>

      {error && (
        <div className="mb-4 rounded-lg bg-red-500/20 border border-red-400/50 px-4 py-2 text-xs text-red-100">
          {error}
        </div>
      )}

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium mb-1.5">Name</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First Name"
              className="w-full bg-slate-900/60 border border-white/20 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            />
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last Name"
              className="w-full bg-slate-900/60 border border-white/20 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">Email</label>
          <div className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Email"
              className="flex-1 bg-slate-900/60 border border-white/20 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            />
            <button
              type="button"
              onClick={() => setEmailOtpNotice(true)}
              className="bg-white/15 hover:bg-white/25 border border-white/20 rounded-lg px-4 py-2.5 text-xs font-semibold text-white shrink-0 transition-colors"
            >
              Get OTP
            </button>
          </div>
          {emailOtpNotice && (
            <p className="mt-1.5 text-[11px] text-[#f6c648]">
              Demo Note: OTP email delivery requires backend integration.
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">Phone</label>
          <div className="flex gap-2">
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter Phone No."
              className="flex-1 bg-slate-900/60 border border-white/20 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            />
            <button
              type="button"
              onClick={() => setPhoneOtpNotice(true)}
              className="bg-white/15 hover:bg-white/25 border border-white/20 rounded-lg px-4 py-2.5 text-xs font-semibold text-white shrink-0 transition-colors"
            >
              Get OTP
            </button>
          </div>
          {phoneOtpNotice && (
            <p className="mt-1.5 text-[11px] text-[#f6c648]">
              Demo Note: SMS OTP delivery requires backend integration.
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">
            Upload Resume
          </label>
          <label className="w-full bg-slate-900/60 border border-dashed border-white/30 rounded-lg px-4 py-2.5 text-sm text-blue-100 hover:bg-slate-900/80 flex items-center gap-2 cursor-pointer transition-colors">
            <Upload className="w-4 h-4 shrink-0" />
            <span>{resumeName ?? "Upload your Resume (PDF, DOC, DOCX)"}</span>
            <input
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setResumeName(e.target.files?.[0]?.name ?? null)}
            />
          </label>
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleSubmit}
            className="px-10 py-2.5 rounded-lg bg-[#f73e5d] hover:bg-[#e12f4e] text-white font-semibold text-sm shadow transition-colors"
          >
            Submit
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-10 py-2.5 rounded-lg bg-white/15 hover:bg-white/25 border border-white/20 text-white font-semibold text-sm transition-colors"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
