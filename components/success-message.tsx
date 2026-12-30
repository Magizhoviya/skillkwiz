"use client";

import { CheckCircle2 } from "lucide-react";

interface SuccessMessageProps {
  title: string;
  message: string;
  buttonText: string;
  onContinue: () => void;
}

export default function SuccessMessage({
  title,
  message,
  buttonText,
  onContinue,
}: SuccessMessageProps) {
  return (
    <div className="text-center text-white py-4">
      <div className="flex justify-center mb-5">
        <div className="w-20 h-20 rounded-full bg-emerald-500/20 ring-8 ring-emerald-500/10 flex items-center justify-center">
          <CheckCircle2 className="w-12 h-12 text-emerald-400" />
        </div>
      </div>

      <h2 className="text-2xl sm:text-3xl font-bold mb-3">{title}</h2>
      <p className="text-blue-100 text-sm sm:text-base mb-7 max-w-md mx-auto leading-relaxed">
        {message}
      </p>

      <button
        type="button"
        onClick={onContinue}
        className="px-10 py-2.5 rounded-lg bg-[#f6c648] text-[#00286b] hover:bg-[#fbd462] font-bold text-sm shadow transition-colors"
      >
        {buttonText}
      </button>
    </div>
  );
}
