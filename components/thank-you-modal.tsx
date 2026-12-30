"use client";

import { useEffect } from "react";
import { CheckCircle2, X } from "lucide-react";

interface ThankYouModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  note?: string;
  buttonText?: string;
  onClose: () => void;
}

export default function ThankYouModal({
  isOpen,
  title,
  message,
  note,
  buttonText = "Close",
  onClose,
}: ThankYouModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="thank-you-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl border border-slate-100 text-center animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-[#00418d]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 ring-8 ring-emerald-50/50">
          <CheckCircle2 className="h-10 w-10 text-emerald-600" />
        </div>

        <h2
          id="thank-you-modal-title"
          className="text-2xl font-bold text-[#00418d] mb-2"
        >
          {title}
        </h2>
        <p className="text-slate-600 text-sm leading-relaxed mb-4">{message}</p>

        {note && (
          <div className="mb-5 rounded-lg bg-[#f4f8fd] border border-[#c3dfff] px-3.5 py-2.5 text-xs text-[#00418d] text-left">
            {note}
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="w-full rounded-lg bg-[#00418d] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#042578] transition-colors focus:outline-none focus:ring-2 focus:ring-[#00418d] focus:ring-offset-2"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}
