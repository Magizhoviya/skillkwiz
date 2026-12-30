import { Edit } from "lucide-react";
import Image from "next/image";

export default function EmployerProfile() {
  return (
    <div className="text-white">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8 bg-white/10 border border-white/15 rounded-xl p-6">
        <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden bg-slate-200 border-4 border-white/30 flex-shrink-0">
          <Image
            src="/images/homepage/7.png"
            alt="Robert Jane profile picture"
            fill
            sizes="144px"
            className="object-cover"
          />
        </div>

        <div className="flex-1 text-center md:text-left w-full">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
            <div>
              <h1 className="text-3xl font-bold mb-1">Robert Jane</h1>
              <h2 className="text-lg text-[#f6c648] font-semibold mb-4">
                Amazon (Demo Profile)
              </h2>
            </div>
            <span
              className="inline-flex items-center justify-center gap-1.5 self-center md:self-start rounded-full bg-white/10 px-3 py-1 text-xs text-blue-100"
              title="Profile editing requires backend persistence"
            >
              <Edit className="w-3.5 h-3.5" />
              Read-only Preview
            </span>
          </div>

          <div className="space-y-1.5 text-sm sm:text-base text-blue-50">
            <p>
              <span className="font-semibold text-white">Department: </span>
              Human Resources
            </p>
            <p>
              <span className="font-semibold text-white">Contact No: </span>
              +91-9740377330
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
