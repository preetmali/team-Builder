"use client";

import { useMemo, useRef, useState } from "react";
import MainHeader from "@/components/MainHeader";
import MainNav from "@/components/MainNav";

const FILTERS = [
  { key: "all", label: "All Projects" },
  { key: "devs", label: "Seeking Devs" },
  { key: "designers", label: "Seeking Designers" },
  { key: "faculty", label: "Faculty Backed" },
  { key: "hackathon", label: "Hackathon" },
];

const INITIAL_ROLES = ["Frontend Dev", "AI / ML Engineer", "Product Designer"];

export default function MarketplacePage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [pitchOpen, setPitchOpen] = useState(false);
  const [applied, setApplied] = useState<Record<string, boolean>>({});
  const [pitchTitle, setPitchTitle] = useState("");
  const [selectedRoles, setSelectedRoles] = useState<string[]>([
    "Frontend Dev",
  ]);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  function showToast(message: string) {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3200);
  }

  function applyToProject(name: string) {
    if (applied[name]) return;
    window.setTimeout(() => {
      setApplied((prev) => ({ ...prev, [name]: true }));
      showToast(
        "Application & verified portfolio sent to " + name + " team!"
      );
    }, 250);
  }

  function submitPitch() {
    setPitchOpen(false);
    showToast("Pitch submitted! Faculty review scheduled within 24h.");
  }

  const query = search.trim().toLowerCase();
  const showAura = useMemo(() => {
    const categoryMatch = activeFilter === "all" || activeFilter === "devs" || activeFilter === "designers" || activeFilter === "faculty";
    const text = "AuraHealth Non-invasive glucose tracking via optical sensors Engineering a wearable infrared spectroscope sensor combined with edge ML Hardware Flutter Machine Learning Signal Processing".toLowerCase();
    return categoryMatch && (!query || text.includes(query));
  }, [activeFilter, query]);
  const showCampus = useMemo(() => {
    const categoryMatch = activeFilter === "all" || activeFilter === "devs";
    const text = "CampusCycle P2P sustainable bike sharing repair network Decentralized dockless locking hardware React Native Node.js IoT BLE PostgreSQL".toLowerCase();
    return categoryMatch && (!query || text.includes(query));
  }, [activeFilter, query]);
  const showLang = useMemo(() => {
    const categoryMatch = activeFilter === "all" || activeFilter === "devs" || activeFilter === "faculty" || activeFilter === "hackathon";
    const text = "LangPulse Real-time conversational AI tutor Next.js OpenAI API Python WebRTC".toLowerCase();
    return categoryMatch && (!query || text.includes(query));
  }, [activeFilter, query]);

  function ApplyButton({
    name,
    fullWidth = false,
  }: {
    name: string;
    fullWidth?: boolean;
  }) {
    const isApplied = Boolean(applied[name]);
    return (
      <button
        onClick={() => applyToProject(name)}
        disabled={isApplied}
        className={
          (fullWidth
            ? "w-full sm:w-auto px-4 py-2 "
            : "flex-1 sm:flex-initial px-4 py-2 ") +
          "rounded-lg font-label-md text-label-md font-semibold shadow transition-all flex items-center justify-center gap-1.5 " +
          (isApplied
            ? "bg-secondary text-on-secondary cursor-default"
            : "bg-primary-container text-on-primary hover:bg-primary")
        }
      >
        {isApplied ? (
          <>
            <span className="material-symbols-outlined text-[16px]">
              check
            </span>
            <span>Applied</span>
          </>
        ) : (
          <>
            <span>Apply to Team</span>
            <span className="material-symbols-outlined text-[16px]">
              arrow_forward
            </span>
          </>
        )}
      </button>
    );
  }

  return (
    <div className="theme-main bg-surface font-body-md text-body-md text-on-surface flex flex-col min-h-[884px]">
      <MainHeader subtitle="Marketplace" />
      <main className="flex-1 flex flex-col relative w-full pt-16 pb-24 bg-surface">
        <div className="flex flex-col w-full">
          <div className="px-margin pt-space-md flex flex-col gap-space-sm">
            <div className="relative w-full">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-[20px]">
                search
              </span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-surface-container-lowest text-on-surface placeholder:text-outline font-body-md text-body-md pl-11 pr-10 py-3 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-container/20 transition-all"
                placeholder="Search projects, roles, tech stack..."
                type="text"
              />
              <button
                aria-label="Filter options"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">
                  tune
                </span>
              </button>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
              {FILTERS.map((f) => {
                const active = activeFilter === f.key;
                return (
                  <button
                    key={f.key}
                    onClick={() => setActiveFilter(f.key)}
                    aria-pressed={active}
                    className={
                      "filter-pill px-3.5 py-1.5 rounded-full font-label-md text-label-md shrink-0 transition-all " +
                      (active
                        ? "bg-primary-container text-on-primary shadow-sm"
                        : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high")
                    }
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="px-margin pt-space-md">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-container via-primary to-on-primary-fixed-variant p-5 text-on-primary shadow-md">
              <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-secondary/20 blur-2xl pointer-events-none"></div>
              <div className="absolute top-2 right-3 opacity-15 pointer-events-none">
                <svg fill="none" height="84" viewBox="0 0 100 100" width="84">
                  <circle cx="20" cy="20" fill="#ffffff" r="6"></circle>
                  <circle cx="70" cy="30" fill="#ffffff" r="6"></circle>
                  <circle cx="50" cy="70" fill="#ffffff" r="6"></circle>
                  <circle cx="85" cy="80" fill="#ffffff" r="6"></circle>
                  <line stroke="#ffffff" strokeWidth="2" x1="20" x2="70" y1="20" y2="30"></line>
                  <line stroke="#ffffff" strokeWidth="2" x1="70" x2="50" y1="30" y2="70"></line>
                  <line stroke="#ffffff" strokeWidth="2" x1="50" x2="85" y1="70" y2="80"></line>
                </svg>
              </div>
              <div className="relative z-10 flex flex-col gap-2">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-lowest/15 backdrop-blur-md text-secondary-container font-label-sm text-label-sm w-fit">
                  <span className="material-symbols-outlined text-[14px]">
                    bolt
                  </span>
                  <span>CollabGrad Spring Cohort</span>
                </div>
                <h2 className="font-headline-md text-headline-md font-bold tracking-tight text-on-primary">
                  Have an innovative idea?
                </h2>
                <p className="font-body-sm text-body-sm text-on-primary-container max-w-[270px]">
                  Pitch your project, recruit verified campus talent, and earn
                  academic capstone credits.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => setPitchOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-lowest text-primary font-label-lg text-label-lg font-semibold shadow hover:bg-surface-container-lowest/90 active:scale-95 transition-all"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      add_circle
                    </span>
                    <span>Pitch New Project</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="px-margin pt-space-lg pb-space-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">
                Explore Pitches
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-surface-container-high font-label-sm text-label-sm text-primary font-semibold">
                18 Active
              </span>
            </div>
            <button className="flex items-center gap-1 font-label-sm text-label-sm text-primary-container hover:text-primary transition-colors">
              <span>Latest First</span>
              <span className="material-symbols-outlined text-[16px]">
                expand_more
              </span>
            </button>
          </div>

          <div className="px-margin flex flex-col gap-space-md pb-space-lg">
            {showAura && (
              <article className="relative flex flex-col bg-surface-container-lowest rounded-2xl p-space-md shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary-container/30 text-secondary font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[13px]">
                        verified
                      </span>
                      <span>Faculty Endorsed</span>
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-high text-primary font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[13px]">
                        school
                      </span>
                      <span>Credits Avail.</span>
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-error animate-pulse"></span>
                    Urgent Match
                  </span>
                </div>
                <div className="flex flex-col gap-1 mb-3">
                  <h4 className="font-headline-sm text-headline-sm font-bold text-on-surface leading-snug">
                    AuraHealth - Non-invasive glucose tracking via optical
                    sensors
                  </h4>
                  <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">
                    Engineering a wearable infrared spectroscope sensor combined
                    with edge ML to evaluate blood glycemic index without skin
                    punctures.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-3.5">
                  {["Hardware", "Flutter", "Machine Learning", "Signal Processing"].map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-md bg-surface-container text-on-surface font-label-sm text-label-sm font-medium">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low mb-3.5">
                  <div className="flex items-center gap-2.5">
                    <img
                      className="w-9 h-9 rounded-full object-cover shadow-xs"
                      alt="David Kim"
                      src="/images/avatars/david-kim.svg"
                    />
                    <div className="flex flex-col">
                      <span className="font-label-md text-label-md font-semibold text-on-surface">
                        David Kim
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Bio-Engineering · Yr 4
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-surface-container-lowest text-on-surface font-label-sm text-label-sm shadow-xs">
                    <span className="material-symbols-outlined text-[15px] text-primary">
                      workspace_premium
                    </span>
                    <span className="font-semibold text-primary">
                      Dr. Alvarez
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-2 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      Team Recruitment
                    </span>
                    <span className="font-label-sm text-label-sm font-bold text-on-surface">
                      2 of 4 Spots Filled
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-surface-container overflow-hidden">
                    <div
                      className="h-full bg-primary-container rounded-full"
                      style={{ width: "50%" }}
                    ></div>
                  </div>
                  <div className="flex flex-col gap-1.5 pt-1">
                    <div className="flex items-center justify-between text-body-sm">
                      <span className="flex items-center gap-1.5 text-on-surface font-medium">
                        <span className="w-2 h-2 rounded-full bg-primary"></span>
                        1x Mobile Developer
                      </span>
                      <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-primary-container font-semibold">
                        Lvl 2+ Verified
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-body-sm">
                      <span className="flex items-center gap-1.5 text-on-surface font-medium">
                        <span className="w-2 h-2 rounded-full bg-primary"></span>
                        1x UI Designer
                      </span>
                      <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant font-semibold">
                        Figma Specs
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t-0 flex-wrap gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px] text-tertiary">
                      pace
                    </span>
                    <span className="font-label-sm text-label-sm font-semibold text-tertiary">
                      Sprint 3 of 8 (Prototyping)
                    </span>
                  </div>
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <button className="flex-1 sm:flex-initial px-3 py-2 rounded-lg bg-surface-container text-on-surface-variant font-label-md text-label-md font-semibold hover:bg-surface-container-high transition-colors flex items-center justify-center gap-1">
                      <span className="material-symbols-outlined text-[16px]">
                        visibility
                      </span>
                      <span>Pitch Deck</span>
                    </button>
                    <ApplyButton name="AuraHealth" />
                  </div>
                </div>
              </article>
            )}

            {showCampus && (
              <article className="relative flex flex-col bg-surface-container-lowest rounded-2xl p-space-md shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary-container/30 text-secondary font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[13px]">
                        eco
                      </span>
                      <span>Sustainability Grant</span>
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                      <span>Seed Funded</span>
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-primary font-label-sm text-label-sm font-semibold">
                    Pre-Incubation
                  </span>
                </div>
                <div className="flex flex-col gap-1 mb-3">
                  <h4 className="font-headline-sm text-headline-sm font-bold text-on-surface leading-snug">
                    CampusCycle - P2P sustainable bike sharing &amp; repair
                    network
                  </h4>
                  <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">
                    Decentralized dockless locking hardware and student
                    peer-to-peer bike maintenance network to eliminate campus
                    micro-mobility waste.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-3.5">
                  {["React Native", "Node.js", "IoT BLE", "PostgreSQL"].map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-md bg-surface-container text-on-surface font-label-sm text-label-sm font-medium">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low mb-3.5">
                  <div className="flex items-center gap-2.5">
                    <img
                      className="w-9 h-9 rounded-full object-cover shadow-xs"
                      alt="Sarah Chen"
                      src="/images/avatars/sarah-chen.svg"
                    />
                    <div className="flex flex-col">
                      <span className="font-label-md text-label-md font-semibold text-on-surface">
                        Sarah Chen
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Civil Eng &amp; CS · Yr 3
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-on-surface-variant font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-[16px] text-secondary">
                      handshake
                    </span>
                    <span>Equity Option</span>
                  </div>
                </div>
                <div className="flex flex-col gap-2 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      Team Recruitment
                    </span>
                    <span className="font-label-sm text-label-sm font-bold text-on-surface">
                      3 of 4 Spots Filled
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-surface-container overflow-hidden">
                    <div
                      className="h-full bg-secondary rounded-full"
                      style={{ width: "75%" }}
                    ></div>
                  </div>
                  <div className="flex flex-col gap-1.5 pt-1">
                    <div className="flex items-center justify-between text-body-sm">
                      <span className="flex items-center gap-1.5 text-on-surface font-medium">
                        <span className="w-2 h-2 rounded-full bg-secondary"></span>
                        Backend Lead (Co-founder)
                      </span>
                      <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-primary-container font-semibold">
                        Lvl 3+ Verified
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t-0 flex-wrap gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px] text-primary">
                      groups
                    </span>
                    <span className="font-label-sm text-label-sm font-semibold text-primary">
                      Seeking Co-founders
                    </span>
                  </div>
                  <ApplyButton name="CampusCycle" fullWidth />
                </div>
              </article>
            )}

            {showLang && (
              <article className="relative flex flex-col bg-surface-container-lowest rounded-2xl p-space-md shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-high text-primary font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[13px]">
                        psychology
                      </span>
                      <span>AI Hackathon Winner</span>
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                      <span>Fast-track Review</span>
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-primary font-label-sm text-label-sm font-semibold">
                    MVP Testing
                  </span>
                </div>
                <div className="flex flex-col gap-1 mb-3">
                  <h4 className="font-headline-sm text-headline-sm font-bold text-on-surface leading-snug">
                    LangPulse - Real-time conversational AI tutor for second
                    language learners
                  </h4>
                  <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">
                    Sub-150ms speech-to-speech phoneme evaluation and adaptive
                    contextual roleplaying with dynamic cognitive memory
                    profiles.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-3.5">
                  {["Next.js", "OpenAI API", "Python", "WebRTC"].map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-md bg-surface-container text-on-surface font-label-sm text-label-sm font-medium">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low mb-3.5">
                  <div className="flex items-center gap-2.5">
                    <img
                      className="w-9 h-9 rounded-full object-cover shadow-xs"
                      alt="Marcus Vance"
                      src="/images/avatars/marcus-vance.svg"
                    />
                    <div className="flex flex-col">
                      <span className="font-label-md text-label-md font-semibold text-on-surface">
                        Marcus Vance
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Cognitive Science · Yr 4
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-surface-container-lowest text-on-surface font-label-sm text-label-sm shadow-xs">
                    <span className="material-symbols-outlined text-[15px] text-secondary">
                      verified
                    </span>
                    <span className="font-semibold text-secondary">
                      Faculty Mentor Assigned
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-2 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      Team Recruitment
                    </span>
                    <span className="font-label-sm text-label-sm font-bold text-on-surface">
                      1 of 3 Spots Filled
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-surface-container overflow-hidden">
                    <div
                      className="h-full bg-primary-container rounded-full"
                      style={{ width: "33%" }}
                    ></div>
                  </div>
                  <div className="flex flex-col gap-1.5 pt-1">
                    <div className="flex items-center justify-between text-body-sm">
                      <span className="flex items-center gap-1.5 text-on-surface font-medium">
                        <span className="w-2 h-2 rounded-full bg-primary"></span>
                        NLP Engineer
                      </span>
                      <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant font-semibold">
                        Fine-tuning
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-body-sm">
                      <span className="flex items-center gap-1.5 text-on-surface font-medium">
                        <span className="w-2 h-2 rounded-full bg-primary"></span>
                        Prompt Designer &amp; Evaluator
                      </span>
                      <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant font-semibold">
                        Linguistics
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t-0 flex-wrap gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px] text-secondary">
                      rocket_launch
                    </span>
                    <span className="font-label-sm text-label-sm font-semibold text-secondary">
                      Beta Launching in 14 Days
                    </span>
                  </div>
                  <ApplyButton name="LangPulse" fullWidth />
                </div>
              </article>
            )}

            {!showAura && !showCampus && !showLang && (
              <div className="rounded-2xl bg-surface-container-lowest p-8 text-center shadow-sm">
                <span className="material-symbols-outlined text-[40px] text-outline">
                  search_off
                </span>
                <p className="font-headline-sm text-headline-sm font-bold text-on-surface mt-2">
                  No pitches found
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  Try another search or filter to discover teams.
                </p>
              </div>
            )}
          </div>

          <div
            className={
              (pitchOpen ? "flex" : "hidden") +
              " fixed inset-0 z-50 bg-inverse-surface/40 backdrop-blur-xs items-end justify-center p-0 transition-opacity"
            }
            id="pitchModal"
            onClick={(e) => {
              if (e.target === e.currentTarget) setPitchOpen(false);
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Pitch your venture"
              className="w-full max-w-lg bg-surface-container-lowest rounded-t-3xl p-6 shadow-xl flex flex-col gap-4 animate-slide-up"
            >
              <div className="w-12 h-1 bg-surface-container-highest rounded-full self-center mb-1"></div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[24px]">
                    rocket_launch
                  </span>
                  <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">
                    Pitch Your Venture
                  </h3>
                </div>
                <button
                  onClick={() => setPitchOpen(false)}
                  aria-label="Close pitch dialog"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    close
                  </span>
                </button>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Recruit verified student builders and earn formal accreditation
                backed by EduNet faculty.
              </p>
              <div className="flex flex-col gap-3">
                <div>
                  <label
                    htmlFor="pitchTitle"
                    className="font-label-sm text-label-sm text-on-surface-variant mb-1 block"
                  >
                    Project Title
                  </label>
                  <input
                    id="pitchTitle"
                    value={pitchTitle}
                    onChange={(e) => setPitchTitle(e.target.value)}
                    className="w-full bg-surface-container-low text-on-surface p-3 rounded-lg font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="e.g. EcoVolt - P2P EV Battery Swapping"
                    type="text"
                  />
                </div>
                <div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant mb-1 block">
                    Primary Roles Needed
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {INITIAL_ROLES.map((role) => {
                      const selected = selectedRoles.includes(role);
                      return (
                        <button
                          key={role}
                          type="button"
                          onClick={() =>
                            setSelectedRoles((prev) =>
                              prev.includes(role)
                                ? prev.filter((r) => r !== role)
                                : [...prev, role]
                            )
                          }
                          aria-pressed={selected}
                          className={
                            "px-3 py-1.5 rounded-lg font-label-sm text-label-sm cursor-pointer transition-colors " +
                            (selected
                              ? "bg-primary-container text-on-primary"
                              : "bg-surface-container text-on-surface")
                          }
                        >
                          + {role}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="pt-2 flex gap-3">
                <button
                  onClick={() => setPitchOpen(false)}
                  className="flex-1 py-3 rounded-lg bg-surface-container text-on-surface font-label-lg text-label-lg font-semibold"
                >
                  Save Draft
                </button>
                <button
                  onClick={submitPitch}
                  className="flex-1 py-3 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg font-semibold shadow hover:bg-primary transition-colors"
                >
                  Publish Pitch
                </button>
              </div>
            </div>
          </div>

          <div
            id="toastNotification"
            role="status"
            className={
              "fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-on-surface text-surface font-label-md text-label-md shadow-lg flex items-center gap-2 transition-all " +
              (toast
                ? "opacity-100 translate-y-0"
                : "opacity-0 pointer-events-none -translate-y-2")
            }
          >
            <span className="material-symbols-outlined text-[18px] text-secondary-fixed">
              check_circle
            </span>
            <span id="toastMessage">
              {toast ?? "Application submitted successfully!"}
            </span>
          </div>
        </div>
      </main>
      <MainNav active="marketplace" />
    </div>
  );
}
