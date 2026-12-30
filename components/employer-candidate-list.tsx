"use client";

import { useState } from "react";
import { Search, MapPin, Download, CheckCircle2 } from "lucide-react";
import { downloadCandidateReport } from "@/lib/sample-pdf";

interface Candidate {
  id: number;
  name: string;
  initial: string;
  company: string;
  skills: string[];
  percentile: number;
  location: string;
  gender: "male" | "female";
  jobFamily: string;
  email: string;
  color: string;
}

const CANDIDATES: Candidate[] = [
  {
    id: 1,
    name: "K. Pradeep Kishor",
    initial: "P",
    company: "SkillKwiz",
    skills: ["C#", "Java", "SQL"],
    percentile: 85,
    location: "Bangalore",
    gender: "male",
    jobFamily: "software",
    email: "pradeep@example.com",
    color: "bg-emerald-600",
  },
  {
    id: 2,
    name: "Manoj",
    initial: "M",
    company: "SkillKwiz",
    skills: ["C#", "Java", "SQL"],
    percentile: 82,
    location: "Bangalore",
    gender: "male",
    jobFamily: "software",
    email: "manoj@example.com",
    color: "bg-amber-600",
  },
  {
    id: 3,
    name: "Kasiro",
    initial: "K",
    company: "SkillKwiz",
    skills: ["Python", "SQL", "Java"],
    percentile: 88,
    location: "Hyderabad",
    gender: "female",
    jobFamily: "data",
    email: "kasiro@example.com",
    color: "bg-teal-600",
  },
  {
    id: 4,
    name: "Ravi",
    initial: "R",
    company: "SkillKwiz",
    skills: ["C#", "Python", "SQL"],
    percentile: 79,
    location: "Chennai",
    gender: "male",
    jobFamily: "software",
    email: "ravi@example.com",
    color: "bg-blue-700",
  },
];

export default function EmployerCandidateList() {
  const [searchQuery, setSearchQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [jobFamily, setJobFamily] = useState("");
  const [selectedGenders, setSelectedGenders] = useState<string[]>([
    "male",
    "female",
  ]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [downloadedName, setDownloadedName] = useState<string | null>(null);

  const toggleGender = (gender: string) => {
    setSelectedGenders((prev) =>
      prev.includes(gender)
        ? prev.filter((g) => g !== gender)
        : [...prev, gender]
    );
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const clearFilters = () => {
    setSearchQuery("");
    setLocationQuery("");
    setJobFamily("");
    setSelectedGenders(["male", "female"]);
    setSelectedSkills([]);
  };

  const filteredCandidates = CANDIDATES.filter((c) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.skills.some((s) => s.toLowerCase().includes(q));

    const loc = locationQuery.trim().toLowerCase();
    const matchesLocation = !loc || c.location.toLowerCase().includes(loc);

    const matchesFamily = !jobFamily || c.jobFamily === jobFamily;
    const matchesGender =
      selectedGenders.length === 0 || selectedGenders.includes(c.gender);
    const matchesSkills =
      selectedSkills.length === 0 ||
      selectedSkills.some((s) => c.skills.includes(s));

    return (
      matchesSearch &&
      matchesLocation &&
      matchesFamily &&
      matchesGender &&
      matchesSkills
    );
  });

  const handleViewReport = (candidate: Candidate) => {
    downloadCandidateReport({
      name: candidate.name,
      company: candidate.company,
      skills: candidate.skills,
      percentile: candidate.percentile,
      location: candidate.location,
    });
    setDownloadedName(candidate.name);
    setTimeout(() => setDownloadedName(null), 4000);
  };

  return (
    <div className="text-white">
      {downloadedName && (
        <div className="mb-4 flex items-center gap-2 rounded-lg bg-emerald-600/90 border border-emerald-400/50 px-4 py-2.5 text-sm text-white shadow">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>
            Sample PDF report downloaded for{" "}
            <strong>{downloadedName}</strong>.
          </span>
        </div>
      )}

      {/* Search Bar */}
      <div className="bg-[#1a2b4a] rounded-xl overflow-hidden mb-6 border border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/15">
          <div className="flex items-center px-4 py-3">
            <Search className="w-4 h-4 mr-2 text-blue-200 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Name, email, or skill"
              className="bg-transparent w-full text-sm focus:outline-none text-white placeholder-blue-200/70"
            />
          </div>
          <div className="flex items-center px-4 py-3">
            <MapPin className="w-4 h-4 mr-2 text-blue-200 shrink-0" />
            <input
              type="text"
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              placeholder="Location"
              className="bg-transparent w-full text-sm focus:outline-none text-white placeholder-blue-200/70"
            />
          </div>
          <div className="flex items-center px-4 py-3">
            <select
              value={jobFamily}
              onChange={(e) => setJobFamily(e.target.value)}
              className="w-full bg-transparent text-sm focus:outline-none text-white"
            >
              <option value="" className="text-slate-900">
                All Job Families
              </option>
              <option value="software" className="text-slate-900">
                Software Development
              </option>
              <option value="data" className="text-slate-900">
                Data Science
              </option>
            </select>
          </div>
          <div className="flex items-center justify-between gap-2 px-4 py-2.5">
            <button
              type="button"
              onClick={clearFilters}
              className="text-xs font-medium text-blue-200 hover:text-white"
            >
              Clear Filters
            </button>
            <span className="rounded-full bg-[#00a8e8]/25 border border-[#00a8e8]/40 px-3 py-1 text-xs font-semibold text-white">
              {filteredCandidates.length} Found
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filter Section */}
        <div className="lg:col-span-1">
          <div className="bg-[#2d4685] rounded-xl overflow-hidden border border-white/15">
            <div className="p-4 text-base font-bold bg-white/10">Filters</div>

            <div className="border-t border-white/15 p-4">
              <h3 className="text-sm font-semibold mb-2.5">Gender</h3>
              <div className="space-y-2 text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedGenders.includes("male")}
                    onChange={() => toggleGender("male")}
                    className="w-4 h-4 rounded"
                  />
                  Male
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedGenders.includes("female")}
                    onChange={() => toggleGender("female")}
                    className="w-4 h-4 rounded"
                  />
                  Female
                </label>
              </div>
            </div>

            <div className="border-t border-white/15 p-4">
              <h3 className="text-sm font-semibold mb-2.5">Skills</h3>
              <div className="space-y-2 text-sm">
                {["C#", "Java", "SQL", "Python"].map((skill) => (
                  <label
                    key={skill}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedSkills.includes(skill)}
                      onChange={() => toggleSkill(skill)}
                      className="w-4 h-4 rounded"
                    />
                    {skill}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Candidate List */}
        <div className="lg:col-span-3 space-y-4">
          {filteredCandidates.length === 0 ? (
            <div className="rounded-xl bg-white/10 border border-white/15 p-8 text-center text-sm text-blue-100">
              No candidates match your current filters. Try clearing filters.
            </div>
          ) : (
            filteredCandidates.map((candidate) => (
              <div
                key={candidate.id}
                className="bg-[#2d4685]/90 border border-white/15 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start sm:items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-full ${candidate.color} flex items-center justify-center text-white text-xl font-bold shrink-0 shadow`}
                  >
                    {candidate.initial}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold leading-snug">
                      {candidate.name}
                    </h3>
                    <p className="text-xs text-blue-200">{candidate.company}</p>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-xs text-blue-50">
                      <span>Skills: {candidate.skills.join(", ")}</span>
                      <span className="text-white/40">|</span>
                      <span>Percentile: {candidate.percentile}</span>
                      <span className="text-white/40">|</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#f6c648]" />
                        {candidate.location}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleViewReport(candidate)}
                  className="inline-flex items-center justify-center gap-2 bg-[#00a8e8] hover:bg-[#0092ca] text-white px-4 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition-colors shrink-0"
                >
                  <Download className="h-4 w-4" />
                  View Report
                </button>
              </div>
            ))
          )}
          <p className="text-[11px] text-blue-200/80 pt-1">
            Demo Note: Candidate entries above are sample preview records.
            Clicking &ldquo;View Report&rdquo; downloads a formatted sample PDF
            file locally.
          </p>
        </div>
      </div>
    </div>
  );
}
