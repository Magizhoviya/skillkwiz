"use client";

import { useState } from "react";
import { Info, Calendar, Clock } from "lucide-react";
import { useUI } from "@/contexts/ui-context";

const COMPANIES: Record<string, { label: string; skills: string }> = {
  microsoft: {
    label: "Microsoft",
    skills: "C#, SQL Server, Web 2.0, and React",
  },
  google: {
    label: "Google",
    skills: "Algorithms, TypeScript, Cloud Fundamentals, and SQL",
  },
  amazon: {
    label: "Amazon",
    skills: "Java, System Design, AWS Basics, and Data Structures",
  },
  meta: {
    label: "Meta",
    skills: "React, JavaScript, Frontend Architecture, and APIs",
  },
};

export default function ScheduleAssessment() {
  const { showThankYou } = useUI();
  const [selectedCompany, setSelectedCompany] = useState<string>("microsoft");
  const [country, setCountry] = useState("India");
  const [zipCode, setZipCode] = useState("560041");
  const [centre, setCentre] = useState("Bangalore - Jayanagar Center");
  const [dateValue, setDateValue] = useState("");
  const [timeValue, setTimeValue] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = () => {
    if (!dateValue || !timeValue) {
      setError("Please select both a preferred date and time slot.");
      return;
    }
    setError(null);
    const companyLabel = COMPANIES[selectedCompany]?.label ?? "Employer";
    showThankYou({
      title: "Thank You!",
      message: `Your sample assessment slot request for ${companyLabel} (${centre}) on ${dateValue} at ${timeValue} has been validated.`,
      note: "Demo Mode Notice: No backend scheduling API is connected yet, so no actual seat has been booked.",
      buttonText: "Done",
    });
  };

  const activeCompany = COMPANIES[selectedCompany];

  return (
    <div className="text-white">
      <h1 className="text-3xl font-bold text-center mb-1">
        Schedule Assessment
      </h1>
      <p className="text-center text-blue-100 text-sm mb-6">
        Register for your preferred skill assessment slot
      </p>

      <div className="space-y-6">
        <p className="text-center text-sm sm:text-base text-blue-50">
          Great! Multiple employers have authorized you to take a skill
          assessment with SkillKwiz. Choose one below.
        </p>

        {/* Company Selection */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {Object.entries(COMPANIES).map(([key, info]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedCompany(key)}
              className={`flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-all ${
                selectedCompany === key
                  ? "bg-[#00418d] border-2 border-[#f6c648] text-white shadow"
                  : "bg-slate-900/50 border border-white/15 text-blue-100 hover:bg-slate-900/70"
              }`}
            >
              <span
                className={`w-3 h-3 rounded-full ${
                  selectedCompany === key ? "bg-[#f6c648]" : "bg-slate-400"
                }`}
              />
              {info.label}
            </button>
          ))}
        </div>

        {/* Dynamic Info Box */}
        <div className="bg-[#00418d]/70 border border-[#c3dfff]/30 rounded-xl p-4 flex items-start gap-3 text-sm">
          <Info className="w-5 h-5 text-[#f6c648] shrink-0 mt-0.5" />
          <p>
            <strong>{activeCompany.label}</strong> has authorized you to take an
            assessment for {activeCompany.skills}.
          </p>
        </div>

        {error && (
          <p className="rounded-lg bg-red-500/20 border border-red-400/50 px-4 py-2 text-xs text-red-100">
            {error}
          </p>
        )}

        {/* Form Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">
              Select Country
            </label>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full bg-slate-900/60 border border-white/20 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            >
              <option className="text-slate-900">India</option>
              <option className="text-slate-900">United States</option>
              <option className="text-slate-900">United Kingdom</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">
              Select Zip / PIN Code
            </label>
            <select
              value={zipCode}
              onChange={(e) => setZipCode(e.target.value)}
              className="w-full bg-slate-900/60 border border-white/20 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            >
              <option className="text-slate-900">560041</option>
              <option className="text-slate-900">560001</option>
              <option className="text-slate-900">110001</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">
            Select Testing Centre
          </label>
          <select
            value={centre}
            onChange={(e) => setCentre(e.target.value)}
            className="w-full bg-slate-900/60 border border-white/20 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
          >
            <option className="text-slate-900">
              Bangalore - Jayanagar Center
            </option>
            <option className="text-slate-900">
              Bangalore - Indiranagar Center
            </option>
            <option className="text-slate-900">
              Hyderabad - HITEC City Center
            </option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="schedule-date"
              className="block text-sm font-medium mb-1.5"
            >
              Select a Date
            </label>
            <div className="relative">
              <Calendar className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
              <input
                id="schedule-date"
                type="date"
                value={dateValue}
                onChange={(e) => setDateValue(e.target.value)}
                className="w-full bg-slate-900/60 border border-white/20 rounded-lg pl-9 pr-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="schedule-time"
              className="block text-sm font-medium mb-1.5"
            >
              Select Time
            </label>
            <div className="relative">
              <Clock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
              <input
                id="schedule-time"
                type="time"
                value={timeValue}
                onChange={(e) => setTimeValue(e.target.value)}
                className="w-full bg-slate-900/60 border border-white/20 rounded-lg pl-9 pr-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={handleSubmit}
            className="px-14 py-2.5 rounded-lg bg-[#f73e5d] hover:bg-[#e12f4e] text-white font-semibold text-sm shadow transition-colors"
          >
            Submit Schedule Request
          </button>
        </div>
      </div>
    </div>
  );
}
