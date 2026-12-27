"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import MainHeader from "@/components/MainHeader";
import MainNav from "@/components/MainNav";

type InviteState = Record<string, boolean>;

const CANDIDATES = [
  {
    name: "Alex Rivera",
    avatar: "/images/avatars/alex-rivera.svg",
    subtitle: "UI/UX Specialist • Framer Pro",
    match: "96% Match",
    affinity: "High Affinity",
    highAffinity: true,
    matchBadgeClass:
      "px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-md text-label-md font-extrabold flex items-center gap-1 shadow-sm",
    matchIconClass: "material-symbols-outlined text-[16px] text-secondary",
    bannerIcon: "search_hands_free",
    bannerIconClass: "material-symbols-outlined text-primary text-[18px] shrink-0",
    bannerLabel: "Looking for:",
    bannerLabelClass: "font-semibold text-primary",
    bannerText: "Backend Engineer for upcoming AI Hackathon",
    skills: ["Figma", "Design Systems", "Prototyping"],
    more: "+3 more",
  },
  {
    name: "Chloe Zhang",
    avatar: "/images/avatars/chloe-zhang.svg",
    subtitle: "Data Science • Python Researcher",
    match: "92% Match",
    affinity: "Shared Vision",
    highAffinity: true,
    matchBadgeClass:
      "px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-md text-label-md font-extrabold flex items-center gap-1 shadow-sm",
    matchIconClass: "material-symbols-outlined text-[16px] text-secondary",
    bannerIcon: "psychology",
    bannerIconClass: "material-symbols-outlined text-secondary text-[18px] shrink-0",
    bannerLabel: "Interests:",
    bannerLabelClass: "font-semibold text-secondary",
    bannerText: "Climate Tech • Predictive Modeling",
    skills: ["PyTorch", "GIS Analytics", "Pandas"],
    more: "+4 more",
  },
  {
    name: "Liam Patel",
    avatar: "/images/avatars/liam-patel.svg",
    subtitle: "Full Stack • Solidity Architect",
    match: "88% Match",
    affinity: "Skill Fit",
    highAffinity: false,
    matchBadgeClass:
      "px-2.5 py-1 rounded-full bg-surface-container-highest text-on-surface font-label-md text-label-md font-extrabold flex items-center gap-1 shadow-sm",
    matchIconClass: "material-symbols-outlined text-[16px] text-primary",
    bannerIcon: "hub",
    bannerIconClass: "material-symbols-outlined text-tertiary-container text-[18px] shrink-0",
    bannerLabel: "Interests:",
    bannerLabelClass: "font-semibold text-tertiary-container",
    bannerText: "Distributed Consensus & Micro-Grids",
    skills: ["Solidity", "TypeScript", "Smart Contracts"],
    more: "+2 more",
  },
];

export default function TeamsPage() {
  const [view, setView] = useState<"active" | "discovery">("active");
  const [invited, setInvited] = useState<InviteState>({});
  const [toast, setToast] = useState<string | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterMode, setFilterMode] = useState<"all" | "high" | "verified">(
    "all"
  );
  const activeRef = useRef<HTMLElement>(null);
  const recRef = useRef<HTMLElement>(null);
  const toastTimer = useRef<number | null>(null);

  function switchView(next: "active" | "discovery") {
    setView(next);
    if (next === "active") {
      activeRef.current?.scrollIntoView({ behavior: "smooth" });
    } else {
      recRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }

  function handleInvite(name: string) {
    setInvited((prev) => ({ ...prev, [name]: true }));
    setToast("Invitation sent to " + name + " with sprint preview!");
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3200);
  }

  const candidates =
    filterMode === "high"
      ? CANDIDATES.filter((c) => c.highAffinity)
      : filterMode === "verified"
        ? CANDIDATES
        : CANDIDATES;

  return (
    <div className="theme-main bg-surface font-body-md text-body-md text-on-surface flex flex-col min-h-[884px]">
      <MainHeader subtitle="Teams" />
      <main className="flex-1 flex flex-col relative w-full pt-16 pb-24 bg-surface">
        <div className="flex flex-col w-full">
          <div className="px-margin pt-space-md pb-space-sm flex flex-col gap-space-sm">
            <div className="flex items-center justify-between relative">
              <div className="flex items-center gap-space-xs">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary-fixed text-primary">
                  <span
                    className="material-symbols-outlined text-[20px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    hub
                  </span>
                </span>
                <div>
                  <span className="font-headline-sm text-headline-sm text-on-surface block font-bold">
                    CollabGrad Hub
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    Co-Lab Sprint Network
                  </span>
                </div>
              </div>
              <button
                onClick={() => setFilterOpen((v) => !v)}
                aria-expanded={filterOpen}
                aria-haspopup="menu"
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors font-label-md text-label-md"
              >
                <span className="material-symbols-outlined text-[16px]">
                  tune
                </span>
                <span>Filter</span>
              </button>
              {filterOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-11 z-30 w-52 rounded-xl bg-surface-container-lowest border border-outline-variant/40 shadow-lg p-1.5 flex flex-col gap-0.5"
                >
                  {(
                    [
                      ["all", "All matches"],
                      ["high", "High affinity (90%+)"],
                      ["verified", "Verified students only"],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      role="menuitemradio"
                      aria-checked={filterMode === key}
                      onClick={() => {
                        setFilterMode(key);
                        setFilterOpen(false);
                      }}
                      className={
                        "text-left px-3 py-2 rounded-lg font-label-md text-label-md flex items-center justify-between transition-colors " +
                        (filterMode === key
                          ? "bg-surface-container-high text-primary font-semibold"
                          : "text-on-surface hover:bg-surface-container-low")
                      }
                    >
                      <span>{label}</span>
                      {filterMode === key && (
                        <span className="material-symbols-outlined text-[16px]">
                          check
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="p-1 rounded-xl bg-surface-container-high flex items-center justify-between gap-1 mt-1 shadow-sm">
              <button
                onClick={() => switchView("active")}
                aria-pressed={view === "active"}
                className={
                  "flex-1 py-2 px-3 rounded-lg text-center font-label-md text-label-md transition-all duration-200 flex items-center justify-center gap-1.5 " +
                  (view === "active"
                    ? "bg-surface-container-lowest text-primary shadow-sm font-bold"
                    : "text-on-surface-variant hover:text-on-surface")
                }
              >
                <span className="material-symbols-outlined text-[18px]">
                  group_work
                </span>
                <span>My Active Teams</span>
                <span className="px-1.5 py-0.2 rounded-full bg-primary/10 text-primary text-[10px] font-bold">
                  1
                </span>
              </button>
              <button
                onClick={() => switchView("discovery")}
                aria-pressed={view === "discovery"}
                className={
                  "flex-1 py-2 px-3 rounded-lg text-center font-label-md text-label-md transition-all duration-200 flex items-center justify-center gap-1.5 " +
                  (view === "discovery"
                    ? "bg-surface-container-lowest text-primary shadow-sm font-bold"
                    : "text-on-surface-variant hover:text-on-surface")
                }
              >
                <span className="material-symbols-outlined text-[18px]">
                  auto_awesome
                </span>
                <span>Peer Matches</span>
                <span className="px-1.5 py-0.2 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant text-[10px] font-bold">
                  3 New
                </span>
              </button>
            </div>
          </div>

          <section
            ref={activeRef}
            className="px-margin flex flex-col gap-space-md pb-space-lg"
            id="activeTeamsSection"
          >
            <div className="bg-surface-container-lowest rounded-2xl p-space-md shadow-md flex flex-col gap-space-md">
              <div className="flex items-start justify-between gap-space-sm">
                <div className="flex items-center gap-space-sm min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-primary shrink-0 shadow-inner">
                    <span className="material-symbols-outlined text-[28px]">
                      electric_bolt
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-headline-sm text-headline-sm text-on-surface font-bold truncate">
                        EcoRoute Fleet
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold shrink-0">
                        Sprint 4
                      </span>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                      Autonomous routing &amp; low-carbon transit optimization
                    </p>
                  </div>
                </div>
                <button
                  aria-label="Team settings"
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    more_vert
                  </span>
                </button>
              </div>

              <div className="bg-surface-container-low rounded-xl p-space-sm flex flex-col gap-2">
                <div className="flex items-center justify-between text-on-surface">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-primary text-[18px]">
                      timer
                    </span>
                    <span className="font-label-md text-label-md">
                      Sprint Milestone Deadline
                    </span>
                  </div>
                  <span className="font-label-sm text-label-sm font-semibold text-error bg-error-container/60 px-2 py-0.5 rounded-md">
                    5 days left
                  </span>
                </div>
                <div className="w-full bg-surface-container-highest rounded-full h-3 overflow-hidden p-0.5">
                  <div
                    className="bg-primary rounded-full h-2 transition-all duration-500"
                    style={{ width: "72%" }}
                  ></div>
                </div>
                <div className="flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant pt-0.5">
                  <span>Sprint 4 Delivery (Phase B)</span>
                  <span className="font-bold text-on-surface">
                    72% Completed
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-space-xs">
                <div className="flex items-center justify-between">
                  <span className="font-label-md text-label-md text-on-surface font-semibold flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px] text-secondary">
                      pie_chart
                    </span>
                    Workload &amp; Peer Matrix
                  </span>
                  <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-secondary font-bold bg-secondary-container/30 px-2 py-0.5 rounded-full">
                    <span className="material-symbols-outlined text-[14px]">
                      star
                    </span>
                    4.9 / 5.0 Peer Score
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 mt-1">
                  <div className="bg-surface-container-low p-2.5 rounded-xl flex flex-col items-center text-center">
                    <div className="relative mb-1">
                      <img
                        className="w-10 h-10 rounded-full object-cover shadow-sm"
                        alt="Maya Lin"
                        src="/images/avatars/maya-lin.svg"
                      />
                      <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-secondary text-white text-[9px] flex items-center justify-center font-bold">
                        ✓
                      </span>
                    </div>
                    <span className="font-label-sm text-label-sm text-on-surface font-bold truncate w-full">
                      Maya Lin
                    </span>
                    <span className="font-label-sm text-label-sm text-primary font-semibold">
                      38% Share
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant text-[11px] mt-0.5">
                      Lead Algo
                    </span>
                  </div>
                  <div className="bg-surface-container-low p-2.5 rounded-xl flex flex-col items-center text-center">
                    <div className="relative mb-1">
                      <img
                        className="w-10 h-10 rounded-full object-cover shadow-sm"
                        alt="Alex Rivera"
                        src="/images/avatars/alex-rivera.svg"
                      />
                      <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-primary text-white text-[9px] flex items-center justify-center font-bold">
                        ★
                      </span>
                    </div>
                    <span className="font-label-sm text-label-sm text-on-surface font-bold truncate w-full">
                      Alex Rivera
                    </span>
                    <span className="font-label-sm text-label-sm text-primary font-semibold">
                      32% Share
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant text-[11px] mt-0.5">
                      Telemetry
                    </span>
                  </div>
                  <div className="bg-surface-container-low p-2.5 rounded-xl flex flex-col items-center text-center">
                    <div className="relative mb-1">
                      <img
                        className="w-10 h-10 rounded-full object-cover shadow-sm"
                        alt="Jordan Lee"
                        src="/images/avatars/jordan-lee.svg"
                      />
                      <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-tertiary-container text-white text-[9px] flex items-center justify-center font-bold">
                        ▲
                      </span>
                    </div>
                    <span className="font-label-sm text-label-sm text-on-surface font-bold truncate w-full">
                      Jordan Lee
                    </span>
                    <span className="font-label-sm text-label-sm text-primary font-semibold">
                      30% Share
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant text-[11px] mt-0.5">
                      Hardware QA
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-surface-container p-3 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-[16px] text-primary">
                      forum
                    </span>
                    <span>#fleet-dev-sync</span>
                  </div>
                  <span className="font-body-sm text-body-sm text-on-surface-variant text-[11px]">
                    8m ago
                  </span>
                </div>
                <div className="flex items-start gap-2 bg-surface-container-lowest p-2.5 rounded-lg shadow-sm">
                  <img
                    className="w-6 h-6 rounded-full object-cover shrink-0 mt-0.5"
                    alt="Maya Lin"
                    src="/images/avatars/maya-lin.svg"
                  />
                  <div className="min-w-0">
                    <p className="font-body-sm text-body-sm text-on-surface leading-tight">
                      <span className="font-bold text-on-surface">Maya:</span>{" "}
                      Just merged{" "}
                      <span className="text-primary font-semibold">PR #24</span>{" "}
                      with the new routing algorithm! Ready for review. 🚀
                    </p>
                  </div>
                </div>
                <Link
                  href="/chat"
                  className="w-full mt-1 py-2 rounded-lg bg-surface-container-lowest hover:bg-surface-container-high text-primary font-label-md text-label-md font-semibold flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    chat
                  </span>
                  <span>Open Team Workspace Chat</span>
                </Link>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-label-md text-label-md text-on-surface font-bold">
                    Milestone Tasks
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    2 of 3 Active
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between p-2 rounded-lg bg-surface-container-low">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="material-symbols-outlined text-secondary text-[20px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        check_circle
                      </span>
                      <span className="font-body-md text-body-md text-on-surface line-through opacity-80 truncate">
                        API Integration with OpenCharge
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm font-semibold shrink-0">
                      Done
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-surface-container-low">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="material-symbols-outlined text-primary text-[20px]">
                        pending
                      </span>
                      <span className="font-body-md text-body-md text-on-surface font-medium truncate">
                        Sensor Telemetry Field Stress Test
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-semibold shrink-0">
                      In Progress
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-surface-container-low">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="material-symbols-outlined text-outline text-[20px]">
                        radio_button_unchecked
                      </span>
                      <span className="font-body-md text-body-md text-on-surface-variant truncate">
                        Sprint Retrospective &amp; Faculty Sign-off
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm font-semibold shrink-0">
                      Pending
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section
            ref={recRef}
            className="px-margin flex flex-col gap-space-md pb-space-lg"
            id="recommendationsSection"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="font-headline-sm text-headline-sm text-on-surface font-bold block">
                  AI Smart Match Engine
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Recommended based on research focus &amp; complementary skill
                  matrices
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-bold flex items-center gap-1 shadow-sm">
                <span className="material-symbols-outlined text-[14px]">
                  auto_awesome
                </span>{" "}
                Live
              </span>
            </div>

            {candidates.map((c) => {
              const isInvited = Boolean(invited[c.name]);
              return (
                <div
                  key={c.name}
                  className="bg-surface-container-lowest rounded-2xl p-space-md shadow-md flex flex-col gap-3 transition-transform active:scale-[0.99]"
                >
                  <div className="flex items-start justify-between gap-space-sm">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img
                          className="w-12 h-12 rounded-xl object-cover shadow-sm"
                          alt={c.name}
                          src={c.avatar}
                        />
                        <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-secondary flex items-center justify-center text-white text-[10px]">
                          <span
                            className="material-symbols-outlined text-[10px]"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                          >
                            verified
                          </span>
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                            {c.name}
                          </h3>
                        </div>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                          {c.subtitle}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <div className={c.matchBadgeClass}>
                        <span className={c.matchIconClass}>bolt</span>
                        <span>{c.match}</span>
                      </div>
                      <span className="font-label-sm text-label-sm text-secondary font-medium mt-0.5">
                        {c.affinity}
                      </span>
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center gap-2">
                    <span className={c.bannerIconClass}>{c.bannerIcon}</span>
                    <p className="font-body-sm text-body-sm text-on-surface">
                      <span className={c.bannerLabelClass}>{c.bannerLabel}</span>{" "}
                      {c.bannerText}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {c.skills.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-md bg-surface-container text-on-surface font-label-sm text-label-sm font-medium"
                      >
                        {s}
                      </span>
                    ))}
                    <span className="px-2.5 py-1 rounded-md bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
                      {c.more}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => handleInvite(c.name)}
                      disabled={isInvited}
                      className={
                        "flex-1 py-2.5 px-4 rounded-lg font-label-lg text-label-lg font-semibold shadow-sm flex items-center justify-center gap-2 transition-all " +
                        (isInvited
                          ? "bg-secondary text-on-secondary cursor-default"
                          : "bg-primary-container text-on-primary hover:bg-primary")
                      }
                    >
                      <span className="material-symbols-outlined text-[18px] text-white">
                        {isInvited ? "check" : "person_add"}
                      </span>
                      <span>{isInvited ? "Invited" : "Invite to Project"}</span>
                    </button>
                    <Link
                      href="/profile"
                      aria-label={`View ${c.name}'s profile`}
                      className="w-11 h-11 rounded-lg bg-surface-container flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        badge
                      </span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </section>

          <div
            id="toastNotification"
            role="status"
            className={
              "fixed bottom-20 left-4 right-4 z-50 transform transition-all duration-300 " +
              (toast
                ? "translate-y-0 opacity-100"
                : "translate-y-32 opacity-0 pointer-events-none")
            }
          >
            <div className="bg-inverse-surface text-inverse-on-surface p-3.5 rounded-xl shadow-xl flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-secondary-fixed-dim text-[22px]">
                  mark_email_read
                </span>
                <span
                  className="font-body-sm text-body-sm font-medium"
                  id="toastMessage"
                >
                  {toast ?? "Invitation sent!"}
                </span>
              </div>
              <span className="material-symbols-outlined text-outline-variant text-[18px]">
                done
              </span>
            </div>
          </div>
        </div>
      </main>
      <MainNav active="teams" />
    </div>
  );
}
