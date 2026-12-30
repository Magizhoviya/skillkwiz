"use client";

import { useState } from "react";

interface EmployerRegistrationProps {
  onSubmit: () => void;
}

export default function EmployerRegistration({
  onSubmit,
}: EmployerRegistrationProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [authorized, setAuthorized] = useState<"yes" | "no" | null>(null);
  const [department, setDepartment] = useState("Human Resources");
  const [emailOtpNotice, setEmailOtpNotice] = useState(false);
  const [phoneOtpNotice, setPhoneOtpNotice] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = () => {
    if (!firstName.trim() || !company.trim()) {
      setError("Please enter your name and company name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid work email address.");
      return;
    }
    setError(null);
    onSubmit();
  };

  const handleReset = () => {
    setFirstName("");
    setLastName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setAuthorized(null);
    setDepartment("Human Resources");
    setEmailOtpNotice(false);
    setPhoneOtpNotice(false);
    setError(null);
  };

  return (
    <div className="text-white">
      <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6">
        Employer Registration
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
          <label className="block text-sm font-medium mb-1.5">Company</label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Enter Company Name"
            className="w-full bg-slate-900/60 border border-white/20 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                className="bg-white/15 hover:bg-white/25 border border-white/20 rounded-lg px-3 py-2.5 text-xs font-semibold text-white shrink-0"
              >
                OTP
              </button>
            </div>
            {emailOtpNotice && (
              <p className="mt-1 text-[11px] text-[#f6c648]">
                Demo Note: Email OTP requires backend integration.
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
                className="bg-white/15 hover:bg-white/25 border border-white/20 rounded-lg px-3 py-2.5 text-xs font-semibold text-white shrink-0"
              >
                OTP
              </button>
            </div>
            {phoneOtpNotice && (
              <p className="mt-1 text-[11px] text-[#f6c648]">
                Demo Note: SMS OTP requires backend integration.
              </p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">
            Are you Authorized to Pay?
          </label>
          <div className="flex items-center gap-6 mb-2 text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="authorized"
                checked={authorized === "yes"}
                onChange={() => setAuthorized("yes")}
              />
              Yes
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="authorized"
                checked={authorized === "no"}
                onChange={() => setAuthorized("no")}
              />
              No
            </label>
          </div>
          {authorized === "yes" && (
            <input
              type="text"
              placeholder="Authorization Details (Optional)"
              className="w-full bg-slate-900/60 border border-white/20 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            />
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">Department</label>
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full bg-slate-900/60 border border-white/20 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
          >
            <option className="text-slate-900">Human Resources</option>
            <option className="text-slate-900">Engineering</option>
            <option className="text-slate-900">Marketing</option>
            <option className="text-slate-900">Sales</option>
            <option className="text-slate-900">Finance</option>
          </select>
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
