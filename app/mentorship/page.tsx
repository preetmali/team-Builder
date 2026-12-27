"use client";

import { useRef, useState } from "react";
import MainHeader from "@/components/MainHeader";
import MainNav from "@/components/MainNav";

const FILTERS = [
  { key: "all", label: "All Requests (6)" },
  { key: "awaiting", label: "Awaiting Feedback (3)" },
  { key: "milestone", label: "Milestone Endorsement (2)" },
  { key: "scheduled", label: "Scheduled (1)" },
];

export default function MentorshipPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [rubric, setRubric] = useState({
    tech: true,
    collab: true,
    novelty: false,
  });
  const [highlightRubric, setHighlightRubric] = useState(false);
  const [minting, setMinting] = useState(false);
  const [minted, setMinted] = useState(false);
  const rubricRef = useRef<HTMLDivElement>(null);

  const verifiedCount =
    Number(rubric.tech) + Number(rubric.collab) + Number(rubric.novelty);

  function scrollToRubric() {
    rubricRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setHighlightRubric(true);
    window.setTimeout(() => setHighlightRubric(false), 1200);
  }

  function mintCredential() {
    if (minting || minted) return;
    setMinting(true);
    window.setTimeout(() => {
      setMinting(false);
      setMinted(true);
    }, 650);
  }

  return (
    <div className="theme-main bg-surface font-body-md text-body-md text-on-surface flex flex-col min-h-[884px]">
      <MainHeader subtitle="Mentorship" />
      <main className="flex-1 flex flex-col relative w-full pt-16 pb-24 bg-surface">
        <div className="flex flex-col w-full">
          <section className="relative w-full px-margin pt-4 pb-5 overflow-hidden">
            <div className="relative z-10 flex flex-col gap-space-xs">
              <div className="inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface">
                <span
                  className="material-symbols-outlined text-[16px] text-primary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  verified
                </span>
                <span className="font-label-sm text-label-sm font-semibold tracking-wide uppercase">
                  Faculty &amp; Industry Advisory
                </span>
              </div>
              <h1 className="font-headline-lg-mobile text-headline-lg-mobile font-bold text-on-surface tracking-tight mt-1">
                Faculty Mentorship Hub
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
                Guiding student innovation into rigorous peer credibility and
                venture-ready industry excellence.
              </p>
              <div className="flex items-center gap-space-sm mt-3 pt-3 bg-surface-container-lowest/80 rounded-xl p-3 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center shrink-0 text-primary">
                  <span className="material-symbols-outlined text-[22px]">
                    psychology
                  </span>
                </div>
                <div className="flex flex-col min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-label-md text-label-md text-on-surface">
                      Active Mentee Trajectory
                    </span>
                    <span className="font-label-sm text-label-sm text-secondary font-bold">
                      +18% MoM
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                    6 project artifacts queued for faculty endorsement
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute -right-6 -bottom-6 w-36 h-36 opacity-10 pointer-events-none text-primary">
              <svg className="w-full h-full" fill="currentColor" viewBox="0 0 100 100">
                <circle cx="20" cy="50" r="8"></circle>
                <circle cx="50" cy="20" r="7"></circle>
                <circle cx="80" cy="45" r="9"></circle>
                <circle cx="65" cy="80" r="8"></circle>
                <line stroke="currentColor" strokeWidth="4" x1="20" x2="50" y1="50" y2="20"></line>
                <line stroke="currentColor" strokeWidth="4" x1="50" x2="80" y1="20" y2="45"></line>
                <line stroke="currentColor" strokeWidth="4" x1="80" x2="65" y1="45" y2="80"></line>
                <line stroke="currentColor" strokeWidth="4" x1="65" x2="20" y1="80" y2="50"></line>
              </svg>
            </div>
          </section>

          <section className="px-margin mb-4">
            <div className="w-full bg-surface-container-lowest rounded-2xl p-4 shadow-sm relative overflow-hidden flex flex-col gap-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
                    <span
                      className="material-symbols-outlined text-[20px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      event_available
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1.5">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-tertiary font-bold">
                        Upcoming Clinic
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    </div>
                    <span className="font-headline-sm text-headline-sm text-on-surface">
                      Tomorrow at 2:00 PM
                    </span>
                  </div>
                </div>
                <span className="font-label-sm text-label-sm bg-surface-container-high text-on-surface px-2.5 py-1 rounded-full whitespace-nowrap">
                  3 Confirmed
                </span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center -space-x-2">
                  <img
                    className="w-7 h-7 rounded-full object-cover"
                    alt="Maya Lin"
                    src="/images/avatars/maya-lin.svg"
                  />
                  <img
                    className="w-7 h-7 rounded-full object-cover"
                    alt="David Kim"
                    src="/images/avatars/david-kim.svg"
                  />
                  <img
                    className="w-7 h-7 rounded-full object-cover"
                    alt="Priya Patel"
                    src="/images/avatars/priya-patel.svg"
                  />
                  <div className="w-7 h-7 rounded-full bg-surface-container-highest flex items-center justify-center text-[10px] font-bold text-on-surface">
                    +0
                  </div>
                </div>
                <button className="inline-flex items-center gap-1 text-primary font-label-md text-label-md hover:underline">
                  <span>Manage Zoom &amp; Room 402</span>
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </section>

          <section className="w-full px-margin mb-4">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
              {FILTERS.map((f) => {
                const active = activeFilter === f.key;
                return (
                  <button
                    key={f.key}
                    onClick={() => setActiveFilter(f.key)}
                    aria-pressed={active}
                    className={
                      "mentorship-filter-chip px-3.5 py-2 rounded-full font-label-md text-label-md whitespace-nowrap transition-colors shadow-sm " +
                      (active
                        ? "bg-primary text-on-primary"
                        : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface")
                    }
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="px-margin flex flex-col gap-4 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-headline-sm text-headline-sm text-on-surface">
                  Priority Review Queue
                </span>
                <span className="w-5 h-5 rounded-full bg-surface-container-highest text-on-surface font-label-sm text-label-sm flex items-center justify-center font-bold">
                  2
                </span>
              </div>
              <button className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1 hover:text-on-surface">
                <span className="material-symbols-outlined text-[16px]">
                  swap_vert
                </span>
                <span>Deadline</span>
              </button>
            </div>

            <div className="w-full bg-surface-container-lowest rounded-2xl p-4 shadow-sm flex flex-col gap-3.5 relative overflow-hidden transition-all duration-200">
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5">
                    <span className="inline-block w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
                    <span className="font-label-sm text-label-sm font-bold text-tertiary uppercase tracking-wider">
                      Action Needed
                    </span>
                  </div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-0.5">
                    EcoRoute Autonomous Fleet
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-surface-container font-label-sm text-label-sm text-on-surface whitespace-nowrap">
                  Capstone IV
                </span>
              </div>
              <div className="flex items-center gap-2.5 p-2 rounded-xl bg-surface-container-low">
                <img
                  className="w-9 h-9 rounded-full object-cover"
                  alt="Maya Lin"
                  src="/images/avatars/maya-lin.svg"
                />
                <div className="flex flex-col min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-label-md text-label-md text-on-surface font-semibold truncate">
                      Maya Lin
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant font-normal">
                      · B.S. CS &apos;25
                    </span>
                  </div>
                  <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                    Team Lead · High Performance Computing Track
                  </span>
                </div>
                <div className="shrink-0 flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm">
                  <span className="material-symbols-outlined text-[14px] text-secondary">
                    insights
                  </span>
                  <span>94% Score</span>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="font-label-sm text-label-sm text-on-surface-variant font-medium uppercase tracking-wider">
                  Requested Review
                </span>
                <div className="p-3 rounded-xl bg-surface-container-highest/60 flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-[20px] text-primary shrink-0 mt-0.5">
                    help_outline
                  </span>
                  <div className="flex flex-col">
                    <p className="font-body-md text-body-md text-on-surface font-medium">
                      Algorithm Efficiency Review for Section 4.2
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      &quot;We improved graph search latency by 34%, but request
                      feedback on real-world edge condition convergence before
                      our deployment milestone.&quot;
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-container text-on-surface font-body-sm text-body-sm">
                <span className="material-symbols-outlined text-[18px] text-primary">
                  hourglass_top
                </span>
                <span className="truncate">
                  Pending Review from{" "}
                  <strong className="font-semibold">Prof. Aris Thorne</strong>
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="font-label-sm text-label-sm text-on-surface-variant font-medium uppercase tracking-wider">
                  Submitted Artifacts
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button className="flex items-center gap-2 p-2 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors text-left">
                    <span className="material-symbols-outlined text-[20px] text-primary shrink-0">
                      table_chart
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="font-label-sm text-label-sm text-on-surface truncate">
                        Sprint Matrix
                      </span>
                      <span className="font-body-sm text-[11px] text-on-surface-variant">
                        Verified Git Log
                      </span>
                    </div>
                  </button>
                  <button className="flex items-center gap-2 p-2 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors text-left">
                    <span className="material-symbols-outlined text-[20px] text-error shrink-0">
                      picture_as_pdf
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="font-label-sm text-label-sm text-on-surface truncate">
                        Benchmark Report
                      </span>
                      <span className="font-body-sm text-[11px] text-on-surface-variant">
                        PDF (2.8 MB)
                      </span>
                    </div>
                  </button>
                </div>
              </div>
              <div className="pt-2 flex flex-col gap-2">
                <button
                  onClick={scrollToRubric}
                  className="w-full py-3 px-4 rounded-xl bg-primary text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-sm active:scale-[0.99] transition-transform"
                >
                  <span
                    className="material-symbols-outlined text-[20px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    military_tech
                  </span>
                  <span>Endorse Milestone (Grants Badge)</span>
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button className="py-2.5 px-3 rounded-xl bg-surface-container-high text-on-surface font-label-md text-label-md flex items-center justify-center gap-1.5 hover:bg-surface-variant transition-colors">
                    <span className="material-symbols-outlined text-[18px]">
                      rate_review
                    </span>
                    <span>Inline Feedback</span>
                  </button>
                  <button className="py-2.5 px-3 rounded-xl bg-surface-container-high text-on-surface font-label-md text-label-md flex items-center justify-center gap-1.5 hover:bg-surface-variant transition-colors">
                    <span className="material-symbols-outlined text-[18px]">
                      calendar_add_on
                    </span>
                    <span>Book 15m Clinic</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="w-full bg-surface-container-lowest rounded-2xl p-4 shadow-sm flex flex-col gap-3.5 relative overflow-hidden">
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-col">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container self-start">
                    <span
                      className="material-symbols-outlined text-[14px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      verified
                    </span>
                    <span className="font-label-sm text-label-sm font-bold uppercase tracking-wider">
                      Level 3 Research Endorsed
                    </span>
                  </div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-1.5">
                    AuraHealth Optical Sensor Prototyping
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-surface-container font-label-sm text-label-sm text-on-surface whitespace-nowrap">
                  BioMed BioEng
                </span>
              </div>
              <div className="flex items-center gap-2.5 p-2 rounded-xl bg-surface-container-low">
                <img
                  className="w-9 h-9 rounded-full object-cover"
                  alt="David Kim"
                  src="/images/avatars/david-kim.svg"
                />
                <div className="flex flex-col min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-label-md text-label-md text-on-surface font-semibold truncate">
                      David Kim
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant font-normal">
                      · M.S. BioE &apos;24
                    </span>
                  </div>
                  <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                    Principal Investigator Fellow
                  </span>
                </div>
                <div className="shrink-0 flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                  <span className="material-symbols-outlined text-[14px]">
                    shield
                  </span>
                  <span>Verified</span>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="font-label-sm text-label-sm text-on-surface-variant font-medium uppercase tracking-wider">
                  Resolution Status
                </span>
                <div className="p-3 rounded-xl bg-secondary-container/30 flex items-start gap-2.5">
                  <span
                    className="material-symbols-outlined text-[20px] text-secondary shrink-0 mt-0.5"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    check_circle
                  </span>
                  <div className="flex flex-col">
                    <p className="font-body-md text-body-md text-on-surface font-semibold">
                      IRB Protocol &amp; Safety Architecture Guidance
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      &quot;Faculty note: Feedback submitted by{" "}
                      <strong className="text-on-surface font-medium">
                        Dr. Elena Vance
                      </strong>{" "}
                      on March 28. Safety boundary criteria fulfilled.&quot;
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="px-2.5 py-1 rounded-md bg-surface-container-high text-on-surface font-label-sm text-label-sm flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px] text-primary">
                    school
                  </span>
                  <span>IRB Compliance 100%</span>
                </span>
                <span className="px-2.5 py-1 rounded-md bg-surface-container-high text-on-surface font-label-sm text-label-sm flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px] text-primary">
                    hardware
                  </span>
                  <span>Photoplethysmography Lab Cert</span>
                </span>
              </div>
              <button className="w-full py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container-high text-on-surface font-label-md text-label-md flex items-center justify-center gap-1.5 transition-colors">
                <span className="material-symbols-outlined text-[18px]">
                  history_edu
                </span>
                <span>View Audit Trail &amp; Attestation Block</span>
              </button>
            </div>
          </section>

          <section className="px-margin mb-6">
            <div
              ref={rubricRef}
              className={
                "w-full bg-surface-container-lowest rounded-2xl p-4 shadow-sm flex flex-col gap-3 transition-shadow " +
                (highlightRubric ? "ring-2 ring-primary" : "")
              }
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-primary-fixed text-on-primary-fixed flex items-center justify-center">
                    <span className="material-symbols-outlined text-[18px]">
                      fact_check
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-headline-sm text-headline-sm text-on-surface">
                      Evaluation Rubric &amp; Badging
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      Live Faculty Credential Issuer
                    </span>
                  </div>
                </div>
                <span
                  className={
                    "font-label-md text-label-md px-2.5 py-1 rounded-full font-bold " +
                    (verifiedCount === 3
                      ? "bg-secondary-container text-on-secondary-container"
                      : "bg-surface-container-highest text-primary")
                  }
                >
                  {verifiedCount}/3 Verified
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Criteria below automatically write to Maya Lin’s verified skill
                ledger upon professor submission.
              </p>
              <div className="flex flex-col gap-2 pt-1">
                <label className="flex items-start gap-3 p-3 rounded-xl bg-surface-container-low cursor-pointer hover:bg-surface-container transition-colors select-none">
                  <input
                    className="mt-0.5 w-5 h-5 rounded accent-primary text-on-primary"
                    checked={rubric.tech}
                    onChange={(e) =>
                      setRubric((r) => ({ ...r, tech: e.target.checked }))
                    }
                    type="checkbox"
                  />
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-on-surface font-semibold">
                      Technical Rigor &amp; Methodological Soundness
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Confirms algorithm time complexity constraints and
                      benchmark reproducibility.
                    </span>
                  </div>
                </label>
                <label className="flex items-start gap-3 p-3 rounded-xl bg-surface-container-low cursor-pointer hover:bg-surface-container transition-colors select-none">
                  <input
                    className="mt-0.5 w-5 h-5 rounded accent-primary text-on-primary"
                    checked={rubric.collab}
                    onChange={(e) =>
                      setRubric((r) => ({ ...r, collab: e.target.checked }))
                    }
                    type="checkbox"
                  />
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-on-surface font-semibold">
                      Team Collaboration &amp; Code Attribution
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Validates balanced git commit distribution and documented
                      peer reviews.
                    </span>
                  </div>
                </label>
                <label className="flex items-start gap-3 p-3 rounded-xl bg-surface-container-low cursor-pointer hover:bg-surface-container transition-colors select-none">
                  <input
                    className="mt-0.5 w-5 h-5 rounded accent-primary text-on-primary"
                    checked={rubric.novelty}
                    onChange={(e) =>
                      setRubric((r) => ({ ...r, novelty: e.target.checked }))
                    }
                    type="checkbox"
                  />
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-on-surface font-semibold">
                      Novelty &amp; Commercial Viability
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Qualifies project for CollabGrad Industry Showcase and
                      venture scouting.
                    </span>
                  </div>
                </label>
              </div>
              <div className="flex flex-col gap-1.5 pt-1">
                <label
                  className="font-label-sm text-label-sm text-on-surface-variant font-medium uppercase tracking-wider"
                  htmlFor="prof-comment"
                >
                  Faculty Attestation Remark
                </label>
                <textarea
                  className="w-full bg-surface-container-lowest p-3 rounded-xl text-on-surface font-body-sm text-body-sm outline-none focus:bg-surface-container-low transition-colors"
                  id="prof-comment"
                  placeholder="e.g. Exceptional asymptotic improvement demonstrated in section 4.2. Recommended for patent review."
                  rows={2}
                ></textarea>
              </div>
              {!minted && (
                <button
                  onClick={mintCredential}
                  disabled={minting}
                  className="w-full mt-1 py-3 px-4 rounded-xl bg-secondary text-on-secondary font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-sm active:scale-[0.99] transition-transform disabled:opacity-80"
                  id="submit-attestation-btn"
                >
                  <span
                    className={
                      "material-symbols-outlined text-[20px]" +
                      (minting ? " animate-spin" : "")
                    }
                    style={minting ? undefined : { fontVariationSettings: "'FILL' 1" }}
                  >
                    {minting ? "refresh" : "workspace_premium"}
                  </span>
                  <span>
                    {minting
                      ? "Minting Credential..."
                      : "Mint Verified Skill Credential"}
                  </span>
                </button>
              )}
              <div
                id="toast-message"
                role="status"
                className={
                  (minted ? "flex" : "hidden") +
                  " items-center justify-center gap-2 p-3 rounded-xl bg-secondary-container text-on-secondary-container font-label-md text-label-md text-center transition-all"
                }
              >
                <span className="material-symbols-outlined text-[20px]">
                  task_alt
                </span>
                <span>
                  Credential successfully minted to Student Portfolio Ledger!
                </span>
              </div>
            </div>
          </section>
        </div>
      </main>
      <MainNav active="mentorship" />
    </div>
  );
}
