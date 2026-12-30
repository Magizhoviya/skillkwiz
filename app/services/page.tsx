"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, LogOut } from "lucide-react";
import LoginForm from "@/components/login-form";
import EmployeeRegistration from "@/components/employee-registeration";
import ScheduleAssessment from "@/components/schedule-assessment";
import EmployerRegistration from "@/components/employer-registeration";
import EmployerProfile from "@/components/employer-profile";
import EmployerAssessmentRequest from "@/components/employer-assessment-request";
import EmployerCandidateList from "@/components/employer-candidate-list";
import SuccessMessage from "@/components/success-message";
import { useUI } from "@/contexts/ui-context";

export default function ServicesPage() {
  const { showThankYou } = useUI();

  // Authentication state (demo preview flow)
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<"employer" | "employee" | null>(
    null
  );

  // Registration success states
  const [employeeRegistrationSuccess, setEmployeeRegistrationSuccess] =
    useState(false);
  const [employerRegistrationSuccess, setEmployerRegistrationSuccess] =
    useState(false);

  // Screen states
  const [employeeScreen, setEmployeeScreen] = useState<
    "registration" | "assessment"
  >("registration");
  const [employerScreen, setEmployerScreen] = useState<
    "registration" | "profile" | "assessment" | "candidates"
  >("registration");

  const handleLogin = (type: "employer" | "employee") => {
    setIsLoggedIn(true);
    setUserType(type);
    if (type === "employer") {
      setEmployerScreen("registration");
    } else {
      setEmployeeScreen("registration");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserType(null);
    setEmployeeRegistrationSuccess(false);
    setEmployerRegistrationSuccess(false);
  };

  const handleEmployeeRegistrationComplete = () => {
    setEmployeeRegistrationSuccess(true);
    showThankYou({
      title: "Thank You!",
      message:
        "Your employee registration form passed validation. You can now proceed to schedule your assessment slot.",
      note: "Demo Mode Notice: No backend database is connected; this preview does not persist records.",
      buttonText: "Continue",
    });
  };

  const handleEmployerRegistrationComplete = () => {
    setEmployerRegistrationSuccess(true);
    showThankYou({
      title: "Thank You!",
      message:
        "Your employer registration form passed validation. You can now preview the Employer Profile, Assessment Request, and Candidate List.",
      note: "Demo Mode Notice: No backend database is connected; this preview does not persist records.",
      buttonText: "Continue",
    });
  };

  const continueToEmployeeAssessment = () => {
    setEmployeeRegistrationSuccess(false);
    setEmployeeScreen("assessment");
  };

  const continueToEmployerProfile = () => {
    setEmployerRegistrationSuccess(false);
    setEmployerScreen("profile");
  };

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[#050e2d] relative overflow-x-hidden py-10 md:py-14 pb-16">
      {/* Existing Background Asset */}
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <Image
          src="/images/servicespage/services-bg.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-[#050e2d]/45" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {!isLoggedIn ? (
          <div className="bg-gradient-to-br from-[#273869]/95 to-[#485c91]/90 rounded-2xl p-6 sm:p-8 backdrop-blur-md border border-white/15 shadow-2xl max-w-md mx-auto">
            <LoginForm onLogin={handleLogin} />
          </div>
        ) : (
          <>
            {/* Top Controls */}
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                {userType === "employee" && employeeScreen === "assessment" && (
                  <button
                    type="button"
                    onClick={() => setEmployeeScreen("registration")}
                    className="inline-flex items-center gap-1 text-sm font-medium text-white hover:text-[#f6c648] transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                    Back to Registration
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/25 px-4 py-1.5 text-xs font-semibold text-white hover:bg-white/25 transition-colors"
              >
                <LogOut className="h-3.5 w-3.5" />
                Switch Role / Exit Demo
              </button>
            </div>

            {userType === "employee" ? (
              <div className="bg-gradient-to-br from-[#273869]/95 to-[#485c91]/90 rounded-2xl p-6 sm:p-8 backdrop-blur-md border border-white/15 shadow-2xl">
                {employeeRegistrationSuccess ? (
                  <SuccessMessage
                    title="Registration Successful!"
                    message="Your employee registration preview is complete. You can now proceed to schedule your assessment slot."
                    buttonText="Continue to Assessment"
                    onContinue={continueToEmployeeAssessment}
                  />
                ) : employeeScreen === "registration" ? (
                  <EmployeeRegistration
                    onNext={handleEmployeeRegistrationComplete}
                  />
                ) : (
                  <ScheduleAssessment />
                )}
              </div>
            ) : (
              <>
                {employerRegistrationSuccess ? (
                  <div className="bg-gradient-to-br from-[#273869]/95 to-[#485c91]/90 rounded-2xl p-6 sm:p-8 backdrop-blur-md border border-white/15 shadow-2xl">
                    <SuccessMessage
                      title="Registration Successful!"
                      message="Your employer registration preview is complete. You can now access the employer dashboard screens."
                      buttonText="Continue to Profile"
                      onContinue={continueToEmployerProfile}
                    />
                  </div>
                ) : employerScreen === "registration" ? (
                  <div className="bg-gradient-to-br from-[#273869]/95 to-[#485c91]/90 rounded-2xl p-6 sm:p-8 backdrop-blur-md border border-white/15 shadow-2xl">
                    <EmployerRegistration
                      onSubmit={handleEmployerRegistrationComplete}
                    />
                  </div>
                ) : (
                  <>
                    {/* Employer Navigation Tabs */}
                    <div className="bg-white/20 backdrop-blur-md rounded-xl p-1 mb-4 border border-white/15">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1">
                        <button
                          type="button"
                          onClick={() => setEmployerScreen("profile")}
                          className={`py-2.5 px-4 text-sm text-center text-white font-semibold rounded-lg transition-colors ${
                            employerScreen === "profile"
                              ? "bg-[#00418d] shadow"
                              : "hover:bg-white/10"
                          }`}
                        >
                          Profile
                        </button>
                        <button
                          type="button"
                          onClick={() => setEmployerScreen("assessment")}
                          className={`py-2.5 px-4 text-sm text-center text-white font-semibold rounded-lg transition-colors ${
                            employerScreen === "assessment"
                              ? "bg-[#00418d] shadow"
                              : "hover:bg-white/10"
                          }`}
                        >
                          Assessment Request
                        </button>
                        <button
                          type="button"
                          onClick={() => setEmployerScreen("candidates")}
                          className={`py-2.5 px-4 text-sm text-center text-white font-semibold rounded-lg transition-colors ${
                            employerScreen === "candidates"
                              ? "bg-[#00418d] shadow"
                              : "hover:bg-white/10"
                          }`}
                        >
                          Candidate List
                        </button>
                      </div>
                    </div>

                    {/* Employer Content */}
                    <div className="bg-gradient-to-br from-[#273869]/95 to-[#485c91]/90 rounded-2xl p-6 sm:p-8 backdrop-blur-md border border-white/15 shadow-2xl">
                      {employerScreen === "profile" && <EmployerProfile />}
                      {employerScreen === "assessment" && (
                        <EmployerAssessmentRequest />
                      )}
                      {employerScreen === "candidates" && (
                        <EmployerCandidateList />
                      )}
                    </div>
                  </>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
