"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import ThankYouModal from "@/components/thank-you-modal";
import SignupModal from "@/components/signup-modal";

export interface ThankYouOptions {
  title: string;
  message: string;
  note?: string;
  buttonText?: string;
  onAction?: () => void;
}

interface UIContextValue {
  openSignup: (mode?: "signup" | "signin") => void;
  closeSignup: () => void;
  showThankYou: (options: ThankYouOptions) => void;
  closeThankYou: () => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [signupOpen, setSignupOpen] = useState(false);
  const [signupMode, setSignupMode] = useState<"signup" | "signin">("signup");

  const [thankYouOpen, setThankYouOpen] = useState(false);
  const [thankYouOptions, setThankYouOptions] = useState<ThankYouOptions>({
    title: "Thank You!",
    message: "Your submission has been received.",
  });

  const openSignup = useCallback((mode: "signup" | "signin" = "signup") => {
    setSignupMode(mode);
    setSignupOpen(true);
  }, []);

  const closeSignup = useCallback(() => {
    setSignupOpen(false);
  }, []);

  const showThankYou = useCallback((options: ThankYouOptions) => {
    setThankYouOptions(options);
    setThankYouOpen(true);
  }, []);

  const closeThankYou = useCallback(() => {
    const action = thankYouOptions.onAction;
    setThankYouOpen(false);
    if (action) {
      action();
    }
  }, [thankYouOptions]);

  return (
    <UIContext.Provider
      value={{ openSignup, closeSignup, showThankYou, closeThankYou }}
    >
      {children}
      <SignupModal
        isOpen={signupOpen}
        initialMode={signupMode}
        onClose={closeSignup}
        onSuccess={(opts) => {
          setSignupOpen(false);
          showThankYou(opts);
        }}
      />
      <ThankYouModal
        isOpen={thankYouOpen}
        title={thankYouOptions.title}
        message={thankYouOptions.message}
        note={thankYouOptions.note}
        buttonText={thankYouOptions.buttonText}
        onClose={closeThankYou}
      />
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) {
    throw new Error("useUI must be used inside UIProvider");
  }
  return ctx;
}
