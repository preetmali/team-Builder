"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

const inputClass =
  "w-full px-3.5 py-2.5 text-[13px] bg-surface border border-border-subtle rounded-xl text-text-main placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors";
const labelClass =
  "block text-[12.5px] font-semibold text-text-main mb-1.5";

type Role = "student" | "faculty";

export default function SignupPage() {
  const [role, setRole] = useState<Role>("student");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  function selectRole(next: Role) {
    setRole(next);
    setError("");
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const data = new FormData(e.currentTarget);
    const fullName = String(data.get("fullName") ?? "").trim();
    const email = String(data.get("collegeEmail") ?? "").trim();
    const uni = String(data.get("universityName") ?? "").trim();
    const dept = String(data.get("department") ?? "").trim();
    const pw = String(data.get("signupPassword") ?? "");
    const confirmPw = String(data.get("confirmPassword") ?? "");
    const terms = data.get("terms") === "on";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!fullName || !email || !uni || !dept) {
      setError("Please complete all required profile fields.");
      return;
    }
    if (!emailRegex.test(email)) {
      setError("Please enter a valid college email address.");
      return;
    }
    if (role === "student" && !String(data.get("enrollmentNumber") ?? "").trim()) {
      setError("Please enter your Enrollment Number.");
      return;
    }
    if (role === "faculty") {
      if (
        !String(data.get("facultyId") ?? "").trim() ||
        !String(data.get("designation") ?? "").trim()
      ) {
        setError("Please enter your Faculty ID and Designation.");
        return;
      }
    }
    if (pw.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (pw !== confirmPw) {
      setError("Passwords do not match.");
      return;
    }
    if (!terms) {
      setError("Please agree to the Terms and Conditions to continue.");
      return;
    }

    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setSuccess(
        "Verified " +
          (role === "faculty" ? "Faculty" : "Student") +
          " account created for " +
          fullName +
          "!"
      );
    }, 700);
  }

  return (
    <div className="theme-auth bg-surface font-body text-text-main min-h-[1024px] antialiased selection:bg-primary/15 selection:text-primary">
      <div className="min-h-[1024px] grid grid-cols-1 lg:grid-cols-2">
        <section className="bg-lavender border-b lg:border-b-0 lg:border-r border-border-subtle/70 px-6 py-8 sm:px-12 sm:py-12 lg:px-16 lg:py-14 flex flex-col justify-between">
          <div>
            <Link href="/login" className="flex items-center gap-3 w-fit">
              <img
                src="/images/team-builder-logo.png"
                alt="Team Builder Logo"
                className="w-10 h-10 rounded-xl object-cover border border-border-subtle shadow-sm"
              />
              <div>
                <p className="font-headline text-[17px] font-bold text-text-main leading-tight">
                  Team Builder
                </p>
                <p className="text-[12px] font-medium text-text-secondary">
                  Campus Collaboration
                </p>
              </div>
            </Link>

            <div className="mt-10 lg:mt-12 max-w-md">
              <h1 className="font-headline text-[30px] sm:text-[36px] font-bold text-text-main tracking-tight leading-tight">
                Build Projects That Matter
              </h1>
              <p className="text-[15px] text-text-secondary leading-relaxed mt-2.5 text-pretty">
                Connect with student builders and faculty mentors across
                departments in one verified workspace.
              </p>
            </div>

            <div className="mt-8 rounded-2xl bg-surface border border-border-subtle shadow-sm overflow-hidden max-w-lg">
              <img
                src="/images/auth-collaboration.svg"
                alt="Students and faculty mentors collaborating on campus innovation"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </section>

        <main className="bg-surface px-6 py-10 sm:px-12 lg:px-14 flex items-center justify-center">
          <div className="w-full max-w-[500px]">
            <div className="mb-6">
              <h2 className="font-headline text-[25px] font-bold text-text-main tracking-tight">
                Join the Team Builder Community
              </h2>
              <p className="text-[13.5px] text-text-secondary mt-1.5 leading-relaxed">
                Create your verified academic profile to join teams, pitch
                ideas, and earn faculty endorsements.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
              <div>
                <span className="block text-[13px] font-semibold text-text-main mb-2">
                  Select Role
                </span>
                <div
                  className="grid grid-cols-2 gap-3"
                  role="radiogroup"
                  aria-label="Select Role"
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={role === "student"}
                    aria-pressed={role === "student"}
                    onClick={() => selectRole("student")}
                    className={
                      "role-btn flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-[13.5px] transition-colors " +
                      (role === "student"
                        ? "border-2 border-primary bg-lavender text-primary font-semibold"
                        : "border border-border-subtle bg-surface text-text-secondary hover:bg-lavender/60 font-medium")
                    }
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      school
                    </span>
                    <span>Student</span>
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={role === "faculty"}
                    aria-pressed={role === "faculty"}
                    onClick={() => selectRole("faculty")}
                    className={
                      "role-btn flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-[13.5px] transition-colors " +
                      (role === "faculty"
                        ? "border-2 border-primary bg-lavender text-primary font-semibold"
                        : "border border-border-subtle bg-surface text-text-secondary hover:bg-lavender/60 font-medium")
                    }
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      badge
                    </span>
                    <span>Faculty</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="fullName" className={labelClass}>
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Maya Lin"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="collegeEmail" className={labelClass}>
                    College Email Address
                  </label>
                  <input
                    id="collegeEmail"
                    name="collegeEmail"
                    type="email"
                    autoComplete="email"
                    placeholder="name@university.edu"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="universityName" className={labelClass}>
                    College / University Name
                  </label>
                  <input
                    id="universityName"
                    name="universityName"
                    type="text"
                    autoComplete="organization"
                    placeholder="e.g. Pacific Institute of Tech"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="department" className={labelClass}>
                    Department
                  </label>
                  <input
                    id="department"
                    name="department"
                    type="text"
                    placeholder="e.g. Computer Science"
                    className={inputClass}
                  />
                </div>
              </div>

              <div
                id="studentFields"
                hidden={role !== "student"}
                className="p-3.5 rounded-xl bg-lavender border border-border-subtle grid grid-cols-1 sm:grid-cols-2 gap-3.5"
              >
                <div>
                  <label htmlFor="enrollmentNumber" className={labelClass}>
                    Enrollment Number
                  </label>
                  <input
                    id="enrollmentNumber"
                    name="enrollmentNumber"
                    type="text"
                    placeholder="e.g. EN-2025-0418"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="semesterSelect" className={labelClass}>
                    Semester
                  </label>
                  <select
                    id="semesterSelect"
                    name="semester"
                    defaultValue="5"
                    className="w-full px-3.5 py-2.5 text-[13px] bg-surface border border-border-subtle rounded-xl text-text-main focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  >
                    <option value="1">Semester 1</option>
                    <option value="2">Semester 2</option>
                    <option value="3">Semester 3</option>
                    <option value="4">Semester 4</option>
                    <option value="5">Semester 5</option>
                    <option value="6">Semester 6</option>
                    <option value="7">Semester 7</option>
                    <option value="8">Semester 8</option>
                  </select>
                </div>
              </div>

              <div
                id="facultyFields"
                hidden={role !== "faculty"}
                className="p-3.5 rounded-xl bg-lavender border border-border-subtle grid grid-cols-1 sm:grid-cols-2 gap-3.5"
              >
                <div>
                  <label htmlFor="facultyId" className={labelClass}>
                    Faculty ID
                  </label>
                  <input
                    id="facultyId"
                    name="facultyId"
                    type="text"
                    placeholder="e.g. FAC-8821"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="designation" className={labelClass}>
                    Designation
                  </label>
                  <input
                    id="designation"
                    name="designation"
                    type="text"
                    placeholder="e.g. Associate Professor"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="signupPassword" className={labelClass}>
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="signupPassword"
                      name="signupPassword"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Create password"
                      className="w-full pl-3.5 pr-10 py-2.5 text-[13px] bg-surface border border-border-subtle rounded-xl text-text-main placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="toggle-pw-btn absolute right-2.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-main p-1 rounded-md transition-colors"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        {showPassword ? "visibility_off" : "visibility"}
                      </span>
                    </button>
                  </div>
                </div>
                <div>
                  <label htmlFor="confirmPassword" className={labelClass}>
                    Confirm Password
                  </label>
                  <div className="relative">
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirm ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Confirm password"
                      className="w-full pl-3.5 pr-10 py-2.5 text-[13px] bg-surface border border-border-subtle rounded-xl text-text-main placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm((v) => !v)}
                      aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
                      className="toggle-pw-btn absolute right-2.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-main p-1 rounded-md transition-colors"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        {showConfirm ? "visibility_off" : "visibility"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              <label className="flex items-start gap-2.5 cursor-pointer select-none pt-0.5">
                <input
                  id="termsCheckbox"
                  name="terms"
                  type="checkbox"
                  className="w-4 h-4 mt-0.5 rounded border-border-subtle text-primary focus:ring-primary"
                />
                <span className="text-[12.5px] text-text-secondary leading-snug">
                  I agree to the{" "}
                  <strong className="font-semibold text-text-main">
                    Terms and Conditions
                  </strong>{" "}
                  and Campus Academic Integrity Guidelines.
                </span>
              </label>

              <div
                id="signupError"
                hidden={!error}
                role="alert"
                className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-[12.5px] flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">
                  error
                </span>
                <span id="signupErrorText">{error}</span>
              </div>

              <div
                id="signupSuccess"
                hidden={!success}
                role="status"
                className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[12.5px] flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px] text-success">
                  check_circle
                </span>
                <span id="signupSuccessText">{success}</span>
              </div>

              <button
                id="signupSubmitBtn"
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-xl bg-primary hover:bg-primary-hover text-surface text-[14px] font-semibold shadow-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-65"
              >
                <span id="signupBtnLabel">
                  {loading ? "Creating Account..." : "Create Account"}
                </span>
                <span
                  id="signupBtnIcon"
                  className={
                    "material-symbols-outlined text-[18px]" +
                    (loading ? " animate-spin" : "")
                  }
                >
                  {loading ? "progress_activity" : "person_add"}
                </span>
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-border-subtle text-center">
              <p className="text-[13.5px] text-text-secondary">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-primary hover:text-primary-hover hover:underline ml-1"
                >
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
