"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import MainHeader from "@/components/MainHeader";
import MainNav from "@/components/MainNav";

const HEATMAP: number[] = [
  1, 0, 2, 3, 3, 1, 0, 2, 2, 3, 3, 0, 0, 2, 1, 3, 3, 3, 2, 1, 0, 2, 3, 3, 3,
  2, 1, 0, 3, 3, 3, 2, 2, 1, 3, 3, 3, 0, 2, 1, 1, 3, 3, 2, 0, 2, 3, 3, 3, 3,
  1, 0, 2, 1, 3, 3, 3, 3, 2, 0, 1, 2, 3, 3,
];
const HEATMAP_CLASS = [
  "bg-surface-container-high",
  "bg-secondary-container",
  "bg-secondary-fixed-dim",
  "bg-secondary",
];

const SKILLS = [
  {
    name: "Distributed Systems",
    level: "Lvl 4 Master",
    levelBadge:
      "px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm flex items-center gap-1",
    levelIcon: "check_circle",
    iconFilled: true,
    desc: "Raft consensus, sharded key-value stores & RPC pipelines",
    score: "98%",
    proofIcon: "verified",
    proofIconClass: "material-symbols-outlined text-[16px] text-primary",
    proof: (
      <>
        Endorsed by{" "}
        <strong className="text-on-surface font-semibold">
          Prof. Aris Thorne
        </strong>{" "}
        • 3 Completed Lab Projects
      </>
    ),
  },
  {
    name: "UI/UX Design Systems",
    level: "Lvl 3 Proficient",
    levelBadge:
      "px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm flex items-center gap-1",
    levelIcon: "check_circle",
    iconFilled: true,
    desc: "Figma token pipelines, accessible component libraries (WCAG AAA)",
    score: "92%",
    proofIcon: "groups",
    proofIconClass: "material-symbols-outlined text-[16px] text-secondary",
    proof: (
      <>
        Verified across{" "}
        <strong className="text-on-surface font-semibold">
          4 Cross-Functional Teams
        </strong>
      </>
    ),
  },
  {
    name: "Full-Stack TypeScript",
    level: "Lvl 3 Proficient",
    levelBadge:
      "px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm flex items-center gap-1",
    levelIcon: "check_circle",
    iconFilled: true,
    desc: "Next.js App Router, tRPC, PostgreSQL, strict mode contracts",
    score: "89%",
    proofIcon: "commit",
    proofIconClass: "material-symbols-outlined text-[16px] text-tertiary",
    proof: (
      <>
        <strong className="text-on-surface font-semibold">
          1,420 commits reviewed
        </strong>{" "}
        by TA Senior Staff
      </>
    ),
  },
  {
    name: "PyTorch & NLP",
    level: "Lvl 2 Intermediate",
    levelBadge:
      "px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm flex items-center gap-1",
    levelIcon: "pending",
    iconFilled: false,
    desc: "Transformer fine-tuning, LoRA adapters, evaluation harnesses",
    score: "74%",
    proofIcon: "science",
    proofIconClass:
      "material-symbols-outlined text-[16px] text-primary-container",
    proof: <>Active Capstone Project • Stanford AI Lab (SAIL)</>,
  },
];

const PROJECTS = [
  {
    title: "EcoRoute Transit App",
    badge: "Active Lab",
    badgeClass:
      "px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm",
    role: "Role: Lead System Architect",
    desc: "Micro-mobility telemetry engine with dynamic battery swap routing. Integrated with SFMTA open data.",
    image: "/images/projects/ecoroute.svg",
    tags: ["Go", "gRPC", "PostGIS"],
    commits: "48 commits",
  },
  {
    title: "NeuroRead Assistant",
    badge: "Sprint 4",
    badgeClass:
      "px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm",
    role: "Role: Frontend Engineer & HCI",
    desc: "Accessible reading interface for neurodivergent scholars utilizing real-time text simplification.",
    image: "/images/projects/neuroread.svg",
    tags: ["React 19", "Tailwind", "WAI-ARIA"],
    commits: "26 commits",
  },
];

export default function ProfilePage() {
  const [shareOpen, setShareOpen] = useState(false);
  const timer = useRef<number | null>(null);

  function sharePortfolio() {
    setShareOpen(true);
    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText("https://nexus.campus/portfolio/maya-lin")
        .catch(() => undefined);
    }
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setShareOpen(false), 2400);
  }

  return (
    <div className="theme-main bg-surface font-body-md text-body-md text-on-surface flex flex-col min-h-[884px]">
      <MainHeader subtitle="Profile" showSettings />
      <main className="flex-1 flex flex-col relative w-full pt-16 pb-24 bg-surface">
        <div className="flex flex-col w-full">
          <div className="px-margin flex flex-col gap-space-md">
            <div className="relative overflow-hidden rounded-xl bg-surface-container-lowest p-space-md shadow-sm">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-gradient-to-br from-primary-fixed to-secondary-container opacity-40 rounded-full blur-2xl pointer-events-none"></div>
              <div className="flex flex-col gap-space-sm relative">
                <div className="flex items-start justify-between">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-xl overflow-hidden shadow-sm bg-surface-container-high">
                      <img
                        className="w-full h-full object-cover"
                        alt="Maya Lin"
                        src="/images/avatars/maya-lin.svg"
                      />
                    </div>
                    <div
                      className="absolute -bottom-1 -right-1 bg-secondary-container text-on-secondary-container p-1 rounded-full flex items-center justify-center shadow-sm"
                      title="Tier 1 Verified Contributor"
                    >
                      <span
                        className="material-symbols-outlined text-[16px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        verified
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span>
                      Tier 1 Contributor
                    </span>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[14px]">
                        school
                      </span>
                      <span>Stanford Univ.</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col mt-1">
                  <div className="flex items-center gap-2">
                    <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-bold">
                      Maya Lin
                    </h1>
                    <span
                      className="material-symbols-outlined text-primary-container text-[20px]"
                      title="Faculty Endorsed Profile"
                    >
                      verified_user
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant font-medium">
                    B.S. Computer Science &amp; HCI • Year 3
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-2">
                  <div className="flex flex-col p-2.5 rounded-lg bg-surface-container-low">
                    <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                      Cum. GPA
                    </span>
                    <div className="flex items-baseline gap-1 mt-0.5">
                      <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                        3.92
                      </span>
                      <span className="font-label-sm text-label-sm text-secondary font-semibold">
                        Top 4%
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col p-2.5 rounded-lg bg-surface-container-low">
                    <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                      Code Sprints
                    </span>
                    <div className="flex items-baseline gap-1 mt-0.5">
                      <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                        48
                      </span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        graded
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col p-2.5 rounded-lg bg-surface-container-low">
                    <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                      Trust Score
                    </span>
                    <div className="flex items-baseline gap-1 mt-0.5">
                      <span className="font-headline-sm text-headline-sm text-primary font-bold">
                        99.4
                      </span>
                      <span className="font-label-sm text-label-sm text-secondary font-semibold">
                        ↑ 1.2%
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={sharePortfolio}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg transition-transform active:scale-[0.98] shadow-sm"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      share
                    </span>
                    <span>Share Portfolio</span>
                  </button>
                  <Link
                    href="/settings"
                    aria-label="Edit Profile Details"
                    className="w-11 h-11 flex items-center justify-center rounded-lg bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      tune
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-[22px]">
                    workspace_premium
                  </span>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold tracking-tight">
                    Verified Skills
                  </h2>
                </div>
                <span className="font-label-sm text-label-sm text-primary-container font-semibold bg-primary-fixed px-2 py-0.5 rounded-full">
                  4 Institutional Badges
                </span>
              </div>
              <div className="flex flex-col gap-2.5">
                {SKILLS.map((s) => (
                  <div
                    key={s.name}
                    className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-2"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                            {s.name}
                          </span>
                          <span className={s.levelBadge}>
                            <span
                              className="material-symbols-outlined text-[13px]"
                              style={
                                s.iconFilled
                                  ? { fontVariationSettings: "'FILL' 1" }
                                  : undefined
                              }
                            >
                              {s.levelIcon}
                            </span>
                            {s.level}
                          </span>
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                          {s.desc}
                        </p>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-primary-container font-bold text-label-sm">
                        {s.score}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 p-2 rounded-lg bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                      <span className={s.proofIconClass}>{s.proofIcon}</span>
                      <span className="truncate">{s.proof}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    Academic Contribution Grid
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Last 16 academic cycle weeks
                  </p>
                </div>
                <div className="flex items-center gap-1 text-label-sm font-label-sm text-on-surface-variant">
                  <span>Less</span>
                  <div className="w-2.5 h-2.5 rounded bg-surface-container-high"></div>
                  <div className="w-2.5 h-2.5 rounded bg-secondary-fixed-dim"></div>
                  <div className="w-2.5 h-2.5 rounded bg-secondary"></div>
                  <span>More</span>
                </div>
              </div>
              <div className="w-full overflow-x-auto pb-1">
                <div className="grid grid-rows-4 grid-flow-col gap-1 min-w-[280px]">
                  {HEATMAP.map((level, i) => (
                    <div
                      key={i}
                      className={
                        "w-3.5 h-3.5 rounded hover:scale-125 transition-transform " +
                        HEATMAP_CLASS[level]
                      }
                      title={i === 0 ? "Sprint Lab 1" : `Sprint Lab ${i + 1}`}
                    ></div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1 border-t-0">
                <div className="p-2 rounded-lg bg-surface-container-low text-center">
                  <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    12
                  </span>
                  <span className="block font-label-sm text-label-sm text-on-surface-variant">
                    Team Reviews
                  </span>
                </div>
                <div className="p-2 rounded-lg bg-surface-container-low text-center">
                  <span className="font-headline-sm text-headline-sm text-secondary font-bold">
                    98%
                  </span>
                  <span className="block font-label-sm text-label-sm text-on-surface-variant">
                    On-Time Code
                  </span>
                </div>
                <div className="p-2 rounded-lg bg-surface-container-low text-center">
                  <span className="font-headline-sm text-headline-sm text-primary font-bold">
                    3.2k
                  </span>
                  <span className="block font-label-sm text-label-sm text-on-surface-variant">
                    Peer Tokens
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary-container text-[22px]">
                    rocket_launch
                  </span>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold tracking-tight">
                    Active Deployments
                  </h2>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  2 Ongoing
                </span>
              </div>
              {PROJECTS.map((p) => (
                <div
                  key={p.title}
                  className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-surface-container shrink-0">
                      <img
                        className="w-full h-full object-cover"
                        alt={p.title}
                        src={p.image}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold truncate">
                          {p.title}
                        </h3>
                        <span className={p.badgeClass}>{p.badge}</span>
                      </div>
                      <p className="font-label-md text-label-md text-primary-container font-semibold mt-0.5">
                        {p.role}
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 line-clamp-2">
                        {p.desc}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-1.5">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <span className="font-label-sm text-label-sm text-secondary font-semibold flex items-center gap-0.5">
                      <span className="material-symbols-outlined text-[15px]">
                        commit
                      </span>{" "}
                      {p.commits}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-sm mb-2">
              <div className="flex items-center justify-between">
                <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                  Research &amp; Career Focus
                </h2>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Looking for Q3 Co-Op
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-label-md flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">
                    energy_savings_leaf
                  </span>
                  CleanTech
                </span>
                <span className="px-3 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-md text-label-md flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">
                    smart_toy
                  </span>
                  AI Agents
                </span>
                <span className="px-3 py-1.5 rounded-full bg-surface-container-high text-on-surface font-label-md text-label-md flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">
                    terminal
                  </span>
                  Open Source
                </span>
                <span className="px-3 py-1.5 rounded-full bg-surface-container-high text-on-surface font-label-md text-label-md flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">
                    school
                  </span>
                  EdTech
                </span>
              </div>
            </div>
          </div>

          <div
            id="shareToast"
            role="status"
            className={
              "fixed bottom-20 left-4 right-4 z-50 transform transition-all duration-300 flex justify-center " +
              (shareOpen
                ? "translate-y-0 opacity-100"
                : "translate-y-32 opacity-0 pointer-events-none")
            }
          >
            <div className="bg-inverse-surface text-inverse-on-surface px-4 py-3 rounded-lg shadow-xl flex items-center gap-3">
              <span
                className="material-symbols-outlined text-secondary-fixed text-[20px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                check_circle
              </span>
              <span className="font-label-md text-label-md">
                Verified Cryptographic Link Copied!
              </span>
            </div>
          </div>
        </div>
      </main>
      <MainNav active="profile" />
    </div>
  );
}
