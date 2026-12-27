"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const labelClass =
  "block text-[12.5px] font-semibold text-text-main mb-1.5";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const loginTimer = useRef<number | null>(null);
  const redirectTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (loginTimer.current) window.clearTimeout(loginTimer.current);
      if (redirectTimer.current) window.clearTimeout(redirectTimer.current);
    };
  }, []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const trimmedEmail = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedEmail || !password) {
      setError("Please enter both your college email and password.");
      return;
    }
    if (!emailRegex.test(trimmedEmail)) {
      setError("Please enter a valid college email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    loginTimer.current = window.setTimeout(() => {
      setLoading(false);
      setSuccess("Signed in successfully. Redirecting to your workspace...");
      redirectTimer.current = window.setTimeout(() => {
        router.push("/mentorship");
      }, 800);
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
                Welcome Back, Builder
              </h1>
              <p className="text-[15px] text-text-secondary leading-relaxed mt-2.5 text-pretty">
                Pick up where you left off with your team, mentors, and active
                campus projects.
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

          <div className="hidden lg:flex items-center gap-2 mt-8 text-[12.5px] text-text-secondary">
            <span className="material-symbols-outlined text-[18px] text-primary">
              verified_user
            </span>
            Verified campus identity for students and faculty
          </div>
        </section>

        <main className="bg-surface px-6 py-10 sm:px-12 lg:px-16 flex items-center justify-center">
          <div className="w-full max-w-[420px]">
            <div className="mb-7">
              <h2 className="font-headline text-[26px] font-bold text-text-main tracking-tight">
                Sign In to Team Builder
              </h2>
              <p className="text-[14px] text-text-secondary mt-1.5 leading-relaxed">
                Enter your college credentials to access your workspace.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <div>
                <label htmlFor="loginEmail" className={labelClass}>
                  College Email Address
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined text-[18px] text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                    mail
                  </span>
                  <input
                    id="loginEmail"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@university.edu"
                    aria-invalid={Boolean(error)}
                    className="w-full pl-10 pr-3.5 py-2.5 text-[13px] bg-surface border border-border-subtle rounded-xl text-text-main placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="loginPassword" className="block text-[12.5px] font-semibold text-text-main">
                    Password
                  </label>
                  <Link
                    href="/forgot-password"
                    className="text-[12px] font-semibold text-primary hover:text-primary-hover hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <span className="material-symbols-outlined text-[18px] text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                    lock
                  </span>
                  <input
                    id="loginPassword"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    aria-invalid={Boolean(error)}
                    className="w-full pl-10 pr-10 py-2.5 text-[13px] bg-surface border border-border-subtle rounded-xl text-text-main placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-main p-1 rounded-md transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {showPassword ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  id="rememberMe"
                  name="remember"
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 rounded border-border-subtle text-primary focus:ring-primary"
                />
                <span className="text-[12.5px] text-text-secondary">
                  Keep me signed in on this device
                </span>
              </label>

              <div
                id="loginError"
                hidden={!error}
                role="alert"
                className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-[12.5px] flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">
                  error
                </span>
                <span>{error}</span>
              </div>

              <div
                id="loginSuccess"
                hidden={!success}
                role="status"
                className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[12.5px] flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px] text-success">
                  check_circle
                </span>
                <span>{success}</span>
              </div>

              <button
                id="loginSubmitBtn"
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-xl bg-primary hover:bg-primary-hover text-surface text-[14px] font-semibold shadow-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-65"
              >
                <span>{loading ? "Signing In..." : "Sign In"}</span>
                <span
                  className={
                    "material-symbols-outlined text-[18px]" +
                    (loading ? " animate-spin" : "")
                  }
                >
                  {loading ? "progress_activity" : "login"}
                </span>
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-border-subtle text-center">
              <p className="text-[13.5px] text-text-secondary">
                New to Team Builder?{" "}
                <Link
                  href="/signup"
                  className="font-semibold text-primary hover:text-primary-hover hover:underline ml-1"
                >
                  Create Account
                </Link>
              </p>
            </div>

            <div className="mt-4 flex items-center justify-center gap-1.5 text-[12px] text-text-muted">
              <span className="material-symbols-outlined text-[16px]">
                shield_lock
              </span>
              <span>Protected by verified campus authentication</span>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
