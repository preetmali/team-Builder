"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [sending, setSending] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const value = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!value) {
      setError("Email address is required.");
      return;
    }
    if (!emailRegex.test(value)) {
      setError("Please enter a valid college email address.");
      return;
    }

    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setSuccess(
        "We have sent password reset instructions to " +
          value +
          ". Please check your inbox."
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
                Forgot Your Password?
              </h1>
              <p className="text-[15px] text-text-secondary leading-relaxed mt-2.5 text-pretty">
                Don&apos;t worry! We&apos;ll help you get back to your campus
                community.
              </p>
            </div>

            <div className="mt-8 rounded-2xl bg-surface border border-border-subtle shadow-sm overflow-hidden max-w-lg">
              <img
                src="/images/auth-collaboration.svg"
                alt="Students collaborating on campus projects with faculty mentors"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </section>

        <main className="bg-surface px-6 py-10 sm:px-12 lg:px-16 flex items-center justify-center">
          <div className="w-full max-w-[420px]">
            <div className="mb-7">
              <h2 className="font-headline text-[26px] font-bold text-text-main tracking-tight">
                Reset Your Password
              </h2>
              <p className="text-[14px] text-text-secondary mt-1.5 leading-relaxed">
                Enter your registered college email address to receive password
                reset instructions.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <div>
                <label
                  htmlFor="resetEmail"
                  className="block text-[13px] font-semibold text-text-main mb-1.5"
                >
                  Email Address
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined text-[18px] text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                    mail
                  </span>
                  <input
                    id="resetEmail"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your college email address."
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "resetEmailError" : undefined}
                    className="w-full pl-10 pr-3.5 py-2.5 text-[13.5px] bg-surface border border-border-subtle rounded-xl text-text-main placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>
                <p
                  id="resetEmailError"
                  hidden={!error}
                  className="text-[12px] text-danger mt-1.5"
                >
                  {error}
                </p>
              </div>

              <div
                id="resetSuccess"
                hidden={!success}
                role="status"
                className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[13px] flex items-start gap-2.5"
              >
                <span className="material-symbols-outlined text-[18px] text-success shrink-0 mt-0.5">
                  mark_email_read
                </span>
                <div>
                  <p className="font-semibold">Reset link sent</p>
                  <p
                    id="resetSuccessText"
                    className="text-emerald-700 mt-0.5 text-[12.5px] leading-snug"
                  >
                    {success}
                  </p>
                </div>
              </div>

              <button
                id="resetSubmitBtn"
                type="submit"
                disabled={sending}
                className="w-full py-3 px-4 rounded-xl bg-primary hover:bg-primary-hover text-surface text-[14px] font-semibold shadow-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-65"
              >
                <span id="resetBtnLabel">
                  {sending ? "Sending Reset Link..." : "Send Reset Link"}
                </span>
                <span
                  id="resetBtnIcon"
                  className={
                    "material-symbols-outlined text-[18px]" +
                    (sending ? " animate-spin" : "")
                  }
                >
                  {sending ? "progress_activity" : "send"}
                </span>
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-border-subtle text-center">
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-primary hover:text-primary-hover hover:underline"
              >
                <span className="material-symbols-outlined text-[17px]">
                  arrow_back
                </span>
                <span>Back to Sign In</span>
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
