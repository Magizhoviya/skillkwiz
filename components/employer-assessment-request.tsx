"use client";

import { useState } from "react";
import { Upload } from "lucide-react";
import { useUI } from "@/contexts/ui-context";

const AVAILABLE_SKILLS = ["C++", "Python", "Java", "C#", "SQL", "React"];

export default function EmployerAssessmentRequest() {
  const { showThankYou } = useUI();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [resumeName, setResumeName] = useState<string | null>(null);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    "C++",
    "Python",
  ]);
  const [error, setError] = useState<string | null>(null);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleSubmit = () => {
    if (!firstName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a candidate name and valid email address.");
      return;
    }
    if (selectedSkills.length === 0) {
      setError("Please select at least one skill for assessment.");
      return;
    }
    setError(null);
    const candidateName = `${firstName.trim()} ${lastName.trim()}`.trim();
    showThankYou({
      title: "Assessment Request Validated!",
      message: `Your request for ${candidateName} (${selectedSkills.join(
        ", "
      )}) passed validation.`,
      note: "Demo Mode Notice: No payment or backend assessment request was submitted.",
      buttonText: "Close",
    });
  };

  return (
    <div className="text-white">
      <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6">
        Employer Skill Assessment Request
      </h1>

      {error && (
        <div className="mb-4 rounded-lg bg-red-500/20 border border-red-400/50 px-4 py-2 text-xs text-red-100">
          {error}
        </div>
      )}

      <div className="space-y-5">
        {/* Candidate Name */}
        <div>
          <label className="block text-sm font-medium mb-1.5">
            Candidate Name
          </label>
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

        {/* Email & Phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium mb-1.5">
              Candidate Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Email"
              className="w-full bg-slate-900/60 border border-white/20 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">
              Candidate Phone
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter Phone No."
              className="w-full bg-slate-900/60 border border-white/20 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            />
          </div>
        </div>

        {/* Candidate ID */}
        <div>
          <label className="block text-sm font-medium mb-1.5">
            Candidate ID Type
          </label>
          <select className="w-full bg-slate-900/60 border border-white/20 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]">
            <option className="text-slate-900">PAN Card</option>
            <option className="text-slate-900">Aadhar Card</option>
            <option className="text-slate-900">Voter ID</option>
            <option className="text-slate-900">Passport</option>
          </select>
        </div>

        {/* Upload Resume */}
        <div>
          <label className="block text-sm font-medium mb-1.5">
            Upload Resume (Optional in Demo)
          </label>
          <label className="w-full bg-slate-900/60 border border-dashed border-white/30 rounded-lg px-4 py-2.5 text-sm text-blue-100 hover:bg-slate-900/80 flex items-center gap-2 cursor-pointer transition-colors">
            <Upload className="w-4 h-4 shrink-0" />
            <span>{resumeName ?? "Choose PDF, DOC, or DOCX resume"}</span>
            <input
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setResumeName(e.target.files?.[0]?.name ?? null)}
            />
          </label>
        </div>

        {/* Skills Selector */}
        <div>
          <label className="block text-sm font-medium mb-1.5">
            Select Skills
          </label>
          <div className="bg-slate-900/50 border border-white/15 rounded-lg p-3.5 flex flex-wrap gap-2">
            {AVAILABLE_SKILLS.map((skill) => {
              const active = selectedSkills.includes(skill);
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleSkill(skill)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#f6c648] text-[#00286b]"
                      : "bg-white/15 text-white hover:bg-white/25"
                  }`}
                >
                  {skill}
                </button>
              );
            })}
          </div>
        </div>

        {/* Authorization Text */}
        <p className="text-center text-xs text-blue-200 leading-relaxed">
          Demo Preview Note: No real credit card or billing transaction takes
          place on this page. Submitting validates the request form locally.
        </p>

        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={handleSubmit}
            className="px-12 py-2.5 rounded-lg bg-[#f73e5d] hover:bg-[#e12f4e] text-white font-semibold text-sm shadow transition-colors"
          >
            Submit Request
          </button>
        </div>
      </div>
    </div>
  );
}
