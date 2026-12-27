"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import MainNav from "@/components/MainNav";

type ProjectStatus = "Completed" | "In Progress";
type ViewRole = "student" | "faculty";
type SubmissionType = "student" | "faculty";
type SubmissionStatus = "Pending" | "Submitted";

type Criterion = {
  id: string;
  label: string;
};

type Participant = {
  id: string;
  name: string;
  role: string;
  type: SubmissionType;
  status: SubmissionStatus;
  avg: number | null;
  avatar: string;
};

type StudentSubmission = {
  avg: number;
  comments: string;
};

type FacultySubmission = {
  avg: number;
  remarks: string;
  recommendation: string;
};

const STUDENT_CRITERIA: Criterion[] = [
  { id: "collaboration", label: "Collaboration" },
  { id: "communication", label: "Communication" },
  { id: "technical", label: "Technical Contribution" },
  { id: "tasks", label: "Task Completion" },
  { id: "problemSolving", label: "Problem Solving" },
];

const FACULTY_CRITERIA: Criterion[] = [
  { id: "quality", label: "Project Quality" },
  { id: "coordination", label: "Team Coordination" },
  { id: "techSkills", label: "Technical Skills" },
  { id: "innovation", label: "Innovation" },
  { id: "facultyProblemSolving", label: "Problem Solving" },
];

const INITIAL_PARTICIPANTS: Participant[] = [
  {
    id: "maya",
    name: "Maya Lin",
    role: "Lead Architect (You)",
    type: "student",
    status: "Pending",
    avg: null,
    avatar: "/images/avatars/maya-lin.svg",
  },
  {
    id: "alex",
    name: "Alex Rivera",
    role: "Backend & GIS",
    type: "student",
    status: "Submitted",
    avg: 4.8,
    avatar: "/images/avatars/alex-rivera.svg",
  },
  {
    id: "priya",
    name: "Priya Nair",
    role: "ML Telemetry",
    type: "student",
    status: "Submitted",
    avg: 4.6,
    avatar: "/images/avatars/priya-nair.svg",
  },
  {
    id: "jordan",
    name: "Jordan Kim",
    role: "Mobile UI",
    type: "student",
    status: "Submitted",
    avg: 4.7,
    avatar: "/images/avatars/jordan-kim.svg",
  },
  {
    id: "thorne",
    name: "Dr. Aris Thorne",
    role: "Faculty Mentor",
    type: "faculty",
    status: "Pending",
    avg: null,
    avatar: "/images/avatars/aris-thorne.svg",
  },
];

const INITIAL_STUDENT_RATINGS: Record<string, number> = {
  collaboration: 5,
  communication: 4,
  technical: 5,
  tasks: 5,
  problemSolving: 4,
};

const INITIAL_FACULTY_RATINGS: Record<string, number> = {
  quality: 5,
  coordination: 4,
  techSkills: 5,
  innovation: 5,
  facultyProblemSolving: 5,
};

const FACULTY_RECOMMENDATIONS = [
  {
    value: "Strongly Endorse",
    label: "Strongly Endorse — Exemplary Capstone Execution",
  },
  { value: "Endorse with Minor Revisions", label: "Endorse with Minor Revisions" },
  { value: "Needs Improvement", label: "Needs Improvement — Follow-up Review" },
];

export default function FeedbackPage() {
  const [projectStatus, setProjectStatus] = useState<ProjectStatus>("Completed");
  const [role, setRole] = useState<ViewRole>("student");
  const [participants, setParticipants] = useState<Participant[]>(
    INITIAL_PARTICIPANTS
  );
  const [studentRatings, setStudentRatings] = useState<Record<string, number>>(
    INITIAL_STUDENT_RATINGS
  );
  const [facultyRatings, setFacultyRatings] = useState<Record<string, number>>(
    INITIAL_FACULTY_RATINGS
  );
  const [studentComments, setStudentComments] = useState("");
  const [facultyRemarks, setFacultyRemarks] = useState("");
  const [facultyRecommendation, setFacultyRecommendation] = useState(
    FACULTY_RECOMMENDATIONS[0].value
  );
  const [mayaSubmission, setMayaSubmission] =
    useState<StudentSubmission | null>(null);
  const [facultySubmission, setFacultySubmission] =
    useState<FacultySubmission | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  function showToast(message: string) {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2800);
  }

  const isCompleted = projectStatus === "Completed";
  const isStudent = role === "student";
  const students = participants.filter((p) => p.type === "student");
  const faculty = participants.find((p) => p.type === "faculty");
  const studentSubmitted = students.filter(
    (p) => p.status === "Submitted"
  ).length;
  const studentPending = students.length - studentSubmitted;
  const facultySubmitted = Boolean(faculty && faculty.status === "Submitted");
  const totalRequired = participants.length;
  const totalSubmitted = studentSubmitted + (facultySubmitted ? 1 : 0);
  const completionPct =
    totalRequired > 0 ? Math.round((totalSubmitted / totalRequired) * 100) : 0;
  const rated = participants.filter(
    (p): p is Participant & { avg: number } => typeof p.avg === "number"
  );
  const avgRating = rated.length
    ? rated.reduce((acc, p) => acc + p.avg, 0) / rated.length
    : 0;
  const evalScore = Math.round((avgRating / 5) * 100);
  const allComplete =
    totalRequired > 0 && totalSubmitted === totalRequired;
  const pendingNames = participants
    .filter((p) => p.status === "Pending")
    .map((p) => p.name)
    .join(" and ");
  const headerAvatar = isStudent
    ? "/images/avatars/maya-lin.svg"
    : "/images/avatars/aris-thorne.svg";
  const headerAvatarAlt = isStudent ? "Maya Lin" : "Dr. Aris Thorne";

  function handleStudentSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mayaSubmission) return;

    const values = Object.values(studentRatings);
    const avg = values.reduce((a, b) => a + b, 0) / values.length;
    const comments = studentComments.trim();

    setMayaSubmission({
      avg,
      comments: comments || "No additional comments provided.",
    });
    setParticipants((prev) =>
      prev.map((p) =>
        p.id === "maya"
          ? { ...p, status: "Submitted", avg: Number(avg.toFixed(1)) }
          : p
      )
    );
    showToast("Team member feedback submitted!");
  }

  function handleFacultySubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (facultySubmission) return;

    const values = Object.values(facultyRatings);
    const avg = values.reduce((a, b) => a + b, 0) / values.length;
    const remarks = facultyRemarks.trim();

    setFacultySubmission({
      avg,
      remarks: remarks || "Strong capstone execution and architecture.",
      recommendation: facultyRecommendation,
    });
    setParticipants((prev) =>
      prev.map((p) =>
        p.id === "thorne"
          ? { ...p, status: "Submitted", avg: Number(avg.toFixed(1)) }
          : p
      )
    );
    showToast("Faculty feedback submitted!");
  }

  function renderStarRows(
    criteria: Criterion[],
    ratings: Record<string, number>,
    setRatings: (next: Record<string, number>) => void
  ) {
    return criteria.map((item) => {
      const currentVal = ratings[item.id] ?? 0;

      return (
        <div
          key={item.id}
          className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-surface-dim border border-border-subtle"
        >
          <span className="text-[13px] font-medium text-text-main">
            {item.label}
          </span>
          <div
            className="flex items-center gap-1"
            role="group"
            aria-label={`${item.label} rating`}
          >
            {[1, 2, 3, 4, 5].map((i) => {
              const active = i <= currentVal;
              return (
                <button
                  key={i}
                  type="button"
                  data-criterion={item.id}
                  data-value={String(i)}
                  aria-label={`${i} out of 5 stars for ${item.label}`}
                  onClick={() =>
                    setRatings({ ...ratings, [item.id]: i })
                  }
                  className={
                    "p-0.5 rounded transition-colors " +
                    (active
                      ? "text-warning"
                      : "text-border-subtle hover:text-warning/70")
                  }
                >
                  <span
                    className="material-symbols-outlined text-[20px]"
                    style={{ fontVariationSettings: `'FILL' ${active ? 1 : 0}` }}
                  >
                    star
                  </span>
                </button>
              );
            })}
            <span className="ml-1.5 text-[12px] font-semibold text-text-secondary tabular-nums w-6 text-right">
              {currentVal}/5
            </span>
          </div>
        </div>
      );
    });
  }

  return (
    <div className="theme-feedback bg-lavender font-body text-text-main min-h-[1024px] flex flex-col antialiased selection:bg-primary/15 selection:text-primary">
      <header className="sticky top-0 z-40 bg-surface/95 border-b border-border-subtle">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/teams"
              aria-label="Back to Teams"
              className="w-10 h-10 rounded-full flex items-center justify-center text-text-secondary hover:text-text-main hover:bg-lavender transition-colors shrink-0"
            >
              <span className="material-symbols-outlined text-[22px]">
                arrow_back
              </span>
            </Link>
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src="/images/team-builder-logo.png"
                alt="Team Builder"
                className="w-8 h-8 rounded-lg object-cover border border-border-subtle shrink-0 hidden sm:block"
              />
              <div className="min-w-0">
                <h1 className="font-headline text-[18px] sm:text-[20px] font-bold text-text-main tracking-tight truncate">
                  Project Feedback &amp; Evaluation
                </h1>
                <p className="text-[12px] text-text-secondary truncate">
                  Share feedback and evaluate your team after project
                  completion.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/settings"
              aria-label="Settings"
              className="w-9 h-9 rounded-full flex items-center justify-center text-text-secondary hover:text-text-main hover:bg-lavender transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">
                settings
              </span>
            </Link>
            <img
              id="headerAvatar"
              src={headerAvatar}
              alt={headerAvatarAlt}
              className="w-9 h-9 rounded-full object-cover border border-border-subtle shrink-0"
            />
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-24 flex flex-col gap-6">
        <section
          aria-label="Project overview and preview controls"
          className="bg-surface border border-border-subtle rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
        >
          <div className="flex flex-col gap-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-primary-soft text-primary">
                <span className="material-symbols-outlined text-[14px]">
                  workspaces
                </span>
                Team EcoRoute
              </span>
              <span
                id="projectStatusBadge"
                className={
                  "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold " +
                  (isCompleted
                    ? "bg-success-soft text-success-text"
                    : "bg-warning-soft text-warning-text")
                }
              >
                <span
                  className="material-symbols-outlined text-[14px]"
                  style={
                    isCompleted
                      ? { fontVariationSettings: "'FILL' 1" }
                      : undefined
                  }
                >
                  {isCompleted ? "check_circle" : "pace"}
                </span>
                {projectStatus}
              </span>
              <span className="text-[12px] text-text-muted tabular-nums">
                Sprint 8 of 8 • Spring 2026
              </span>
            </div>
            <h2 className="font-headline text-[18px] sm:text-[20px] font-bold text-text-main tracking-tight">
              EcoRoute Transit App — Micro-Mobility Telemetry
            </h2>
            <p className="text-[13px] text-text-secondary">
              4 Team Members (Maya Lin, Alex Rivera, Priya Nair, Jordan Kim) •
              Faculty Mentor:{" "}
              <span className="font-semibold text-text-main">
                Dr. Aris Thorne
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-border-subtle shrink-0">
            <div className="flex items-center gap-1.5 bg-surface-dim border border-border-subtle rounded-xl p-1">
              <span className="text-[11px] font-semibold text-text-muted px-2">
                Status:
              </span>
              <button
                id="btnStatusCompleted"
                type="button"
                aria-pressed={isCompleted}
                onClick={() => setProjectStatus("Completed")}
                className={
                  "px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-colors " +
                  (isCompleted
                    ? "bg-primary text-surface"
                    : "text-text-secondary hover:text-text-main")
                }
              >
                Completed
              </button>
              <button
                id="btnStatusInProgress"
                type="button"
                aria-pressed={!isCompleted}
                onClick={() => setProjectStatus("In Progress")}
                className={
                  "px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-colors " +
                  (!isCompleted
                    ? "bg-primary text-surface"
                    : "text-text-secondary hover:text-text-main")
                }
              >
                In Progress
              </button>
            </div>

            <div className="flex items-center gap-1.5 bg-surface-dim border border-border-subtle rounded-xl p-1">
              <span className="text-[11px] font-semibold text-text-muted px-2">
                View as:
              </span>
              <button
                id="btnRoleStudent"
                type="button"
                aria-pressed={isStudent}
                onClick={() => setRole("student")}
                className={
                  "px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-colors " +
                  (isStudent
                    ? "bg-primary text-surface"
                    : "text-text-secondary hover:text-text-main")
                }
              >
                Team Member
              </button>
              <button
                id="btnRoleFaculty"
                type="button"
                aria-pressed={!isStudent}
                onClick={() => setRole("faculty")}
                className={
                  "px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-colors " +
                  (!isStudent
                    ? "bg-primary text-surface"
                    : "text-text-secondary hover:text-text-main")
                }
              >
                Faculty Mentor
              </button>
            </div>
          </div>
        </section>

        <section
          id="inProgressState"
          hidden={isCompleted}
          aria-live="polite"
          className="bg-surface border border-border-subtle rounded-2xl p-8 sm:p-12 shadow-sm flex flex-col items-center text-center gap-4"
        >
          <div className="w-14 h-14 rounded-2xl bg-warning-soft text-warning flex items-center justify-center">
            <span className="material-symbols-outlined text-[30px]">
              hourglass_top
            </span>
          </div>
          <div className="max-w-md flex flex-col gap-1.5">
            <h3 className="font-headline text-[18px] font-bold text-text-main">
              Project Still in Progress
            </h3>
            <p className="text-[14px] font-medium text-text-secondary">
              Feedback will be available after project completion.
            </p>
            <p className="text-[12.5px] text-text-muted mt-1">
              Once{" "}
              <span className="font-semibold text-text-main">
                EcoRoute Transit App
              </span>{" "}
              reaches Completed status, summary metrics and peer/faculty
              evaluation forms will unlock automatically.
            </p>
          </div>
          <div className="flex items-center gap-3 mt-1 px-4 py-2.5 rounded-xl bg-lavender border border-border-subtle text-[12.5px] text-text-secondary">
            <span className="material-symbols-outlined text-[18px] text-primary">
              pace
            </span>
            <span>
              Current Milestone:{" "}
              <strong className="text-text-main">Sprint 5 of 8</strong>{" "}
              (Integration Testing)
            </span>
          </div>
        </section>

        <div
          id="completedFeedbackContent"
          hidden={!isCompleted}
          className="flex flex-col gap-6"
        >
          <section
            aria-label="Feedback summary metrics"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch"
          >
            <article className="bg-surface border border-border-subtle rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4 h-full">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-text-muted">
                    Team Member Feedback
                  </p>
                  <p className="font-headline text-[24px] font-bold text-text-main mt-1 tabular-nums">
                    <span id="box1Submitted">{studentSubmitted}</span>
                    <span className="text-[15px] font-medium text-text-muted">
                      {" "}
                      / <span id="box1Total">{students.length}</span>
                    </span>
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]">
                    groups
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-border-subtle text-center">
                <div className="p-2 rounded-lg bg-surface-dim">
                  <p className="text-[11px] text-text-muted">Total</p>
                  <p
                    id="box1TotalSub"
                    className="text-[14px] font-bold text-text-main tabular-nums"
                  >
                    {students.length}
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-success-soft/60">
                  <p className="text-[11px] text-success-text">Submitted</p>
                  <p
                    id="box1SubmittedSub"
                    className="text-[14px] font-bold text-success-text tabular-nums"
                  >
                    {studentSubmitted}
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-warning-soft/70">
                  <p className="text-[11px] text-warning-text">Pending</p>
                  <p
                    id="box1PendingSub"
                    className="text-[14px] font-bold text-warning-text tabular-nums"
                  >
                    {studentPending}
                  </p>
                </div>
              </div>
            </article>

            <article className="bg-surface border border-border-subtle rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4 h-full">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-text-muted">
                    Faculty Feedback
                  </p>
                  <p className="font-headline text-[17px] font-bold text-text-main mt-1.5 truncate">
                    Dr. Aris Thorne
                  </p>
                  <p className="text-[12px] text-text-secondary truncate">
                    Assigned Faculty Mentor
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]">
                    school
                  </span>
                </div>
              </div>
              <div className="pt-3 border-t border-border-subtle flex items-center justify-between gap-2">
                <span className="text-[12px] text-text-secondary">
                  Submission Status
                </span>
                <span
                  id="box2StatusBadge"
                  className={
                    "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11.5px] font-semibold " +
                    (facultySubmitted
                      ? "bg-success-soft text-success-text"
                      : "bg-warning-soft text-warning-text")
                  }
                >
                  <span
                    className="material-symbols-outlined text-[14px]"
                    style={
                      facultySubmitted
                        ? { fontVariationSettings: "'FILL' 1" }
                        : undefined
                    }
                  >
                    {facultySubmitted ? "check_circle" : "schedule"}
                  </span>
                  {facultySubmitted ? "Submitted" : "Pending"}
                </span>
              </div>
            </article>

            <article className="bg-surface border border-border-subtle rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4 h-full">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-text-muted">
                    Overall Project Rating
                  </p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <p
                      id="box3AvgRating"
                      className="font-headline text-[24px] font-bold text-text-main tabular-nums"
                    >
                      {avgRating.toFixed(1)}
                    </p>
                    <span className="text-[13px] font-medium text-text-muted">
                      / 5.0
                    </span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-warning-soft text-warning flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-[22px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                </div>
              </div>
              <div className="pt-3 border-t border-border-subtle flex items-center justify-between gap-2">
                <div
                  id="box3Stars"
                  className="flex items-center gap-0.5 text-warning"
                  aria-label={`${avgRating.toFixed(1)} out of 5 stars`}
                >
                  {[1, 2, 3, 4, 5].map((i) => {
                    const icon =
                      avgRating >= i
                        ? "star"
                        : avgRating >= i - 0.5
                          ? "star_half"
                          : "star";
                    const filled = avgRating >= i - 0.5;
                    return (
                      <span
                        key={i}
                        className="material-symbols-outlined text-[16px]"
                        style={
                          filled
                            ? { fontVariationSettings: "'FILL' 1" }
                            : undefined
                        }
                      >
                        {icon}
                      </span>
                    );
                  })}
                </div>
                <span className="text-[12px] font-semibold text-primary tabular-nums">
                  Score: <span id="box3EvalScore">{evalScore}%</span>
                </span>
              </div>
            </article>

            <article className="bg-surface border border-border-subtle rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4 h-full">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-text-muted">
                    Feedback Status
                  </p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <p
                      id="box4Pct"
                      className="font-headline text-[24px] font-bold text-primary tabular-nums"
                    >
                      {completionPct}%
                    </p>
                    <span className="text-[12px] text-text-secondary tabular-nums">
                      (<span id="box4Submitted">{totalSubmitted}</span> of{" "}
                      <span id="box4Required">{totalRequired}</span> required)
                    </span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]">
                    analytics
                  </span>
                </div>
              </div>
              <div className="pt-3 border-t border-border-subtle flex flex-col gap-1.5">
                <div className="w-full h-2.5 rounded-full bg-surface-dim border border-border-subtle overflow-hidden">
                  <div
                    id="box4ProgressBar"
                    className="h-full rounded-full bg-primary transition-all duration-300"
                    style={{ width: `${completionPct}%` }}
                  ></div>
                </div>
                <div className="flex items-center justify-between text-[11.5px] text-text-muted tabular-nums">
                  <span>
                    Required:{" "}
                    <strong id="box4RequiredSub" className="text-text-main">
                      {totalRequired}
                    </strong>
                  </span>
                  <span>
                    Submitted:{" "}
                    <strong id="box4SubmittedSub" className="text-text-main">
                      {totalSubmitted}
                    </strong>
                  </span>
                </div>
              </div>
            </article>
          </section>

          <section
            aria-label="Participant feedback status and overall summary"
            className="bg-surface border border-border-subtle rounded-2xl p-5 shadow-sm flex flex-col gap-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-border-subtle">
              <div>
                <h3 className="font-headline text-[16px] font-bold text-text-main">
                  Participant Submission Tracker
                </h3>
                <p className="text-[12.5px] text-text-secondary">
                  Every team member and the assigned faculty mentor must submit
                  once per project.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lavender border border-border-subtle text-[11.5px] font-medium text-text-secondary self-start sm:self-auto">
                <span className="material-symbols-outlined text-[15px] text-primary">
                  lock
                </span>
                <span id="authScopeNote">
                  {isStudent
                    ? "Showing authorized view for Maya Lin (Team Member)"
                    : "Showing authorized view for Dr. Aris Thorne (Faculty Mentor)"}
                </span>
              </span>
            </div>

            <div
              id="participantGrid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
            >
              {participants.map((p) => {
                const isSub = p.status === "Submitted";
                return (
                  <div
                    key={p.id}
                    className="p-3 rounded-xl bg-surface-dim border border-border-subtle flex items-center justify-between gap-2.5"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={p.avatar}
                        alt={p.name}
                        className="w-8 h-8 rounded-full object-cover border border-border-subtle shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-[12.5px] font-semibold text-text-main truncate">
                          {p.name}
                        </p>
                        <p className="text-[11px] text-text-muted truncate">
                          {p.role}
                        </p>
                      </div>
                    </div>
                    <span
                      className={
                        "px-2 py-0.5 rounded-full text-[10.5px] font-semibold shrink-0 " +
                        (isSub
                          ? "bg-success-soft text-success-text"
                          : "bg-warning-soft text-warning-text")
                      }
                    >
                      {p.status}
                    </span>
                  </div>
                );
              })}
            </div>

            <div
              id="overallSummaryPanel"
              className="p-4 rounded-xl bg-lavender border border-border-subtle flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[20px] text-primary mt-0.5">
                  summarize
                </span>
                <div>
                  <p className="text-[13.5px] font-semibold text-text-main">
                    Overall Evaluation Summary
                  </p>
                  <p
                    id="overallSummaryText"
                    className="text-[12.5px] text-text-secondary mt-0.5"
                  >
                    {allComplete
                      ? `All ${totalRequired} evaluations are complete! Final project rating is ${avgRating.toFixed(
                          1
                        )} / 5.0 (${evalScore}%).`
                      : `${studentSubmitted} of ${
                          students.length
                        } team members have submitted peer evaluations (${avgRating.toFixed(
                          1
                        )} avg). Waiting on ${pendingNames}.`}
                  </p>
                </div>
              </div>
              <span
                id="overallSummaryBadge"
                className={
                  "px-3 py-1 rounded-full text-[11.5px] font-semibold shrink-0 self-start sm:self-center " +
                  (allComplete
                    ? "bg-success-soft text-success-text"
                    : "bg-warning-soft text-warning-text")
                }
              >
                {allComplete
                  ? "Complete (100%)"
                  : `In Review (${completionPct}%)`}
              </span>
            </div>
          </section>

          <section
            aria-label="Feedback submission forms"
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start"
          >
            <article className="bg-surface border border-border-subtle rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col gap-5">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-border-subtle">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]">
                      rate_review
                    </span>
                  </div>
                  <div>
                    <h3 className="font-headline text-[17px] font-bold text-text-main">
                      Team Member Feedback
                    </h3>
                    <p className="text-[12.5px] text-text-secondary">
                      Peer evaluation across 5 collaboration &amp; delivery
                      criteria
                    </p>
                  </div>
                </div>
                <span
                  id="studentFormStatusBadge"
                  className={
                    "px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0 " +
                    (mayaSubmission
                      ? "bg-success-soft text-success-text"
                      : "bg-warning-soft text-warning-text")
                  }
                >
                  {mayaSubmission ? "Submitted" : "Pending"}
                </span>
              </div>

              <div
                id="studentFormAuthNotice"
                hidden={isStudent}
                className="p-4 rounded-xl bg-surface-dim border border-border-subtle flex items-start gap-3"
              >
                <span className="material-symbols-outlined text-[20px] text-text-muted mt-0.5">
                  shield_lock
                </span>
                <div>
                  <p className="text-[13px] font-semibold text-text-main">
                    Team Member Submission Only
                  </p>
                  <p className="text-[12px] text-text-secondary mt-0.5">
                    Signed in as{" "}
                    <strong className="text-text-main">
                      Dr. Aris Thorne (Faculty Mentor)
                    </strong>
                    . Team member peer evaluations can only be submitted by
                    student team members. Individual peer comments remain
                    private.
                  </p>
                </div>
              </div>

              <div
                id="studentFormSubmittedState"
                hidden={!(isStudent && mayaSubmission)}
                className="p-5 rounded-xl bg-success-soft/50 border border-success/25 flex flex-col gap-3"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="material-symbols-outlined text-[22px] text-success"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    check_circle
                  </span>
                  <div>
                    <p className="text-[14px] font-bold text-success-text">
                      Your Team Member Feedback is Submitted
                    </p>
                    <p className="text-[12px] text-text-secondary">
                      Each participant can submit feedback only once per
                      project.
                    </p>
                  </div>
                </div>
                <div
                  id="studentSubmittedSummary"
                  className="p-3.5 rounded-lg bg-surface border border-border-subtle text-[12.5px] text-text-secondary flex flex-col gap-1.5"
                >
                  <p>
                    <strong>Average Rating Given:</strong>{" "}
                    {mayaSubmission ? `${mayaSubmission.avg.toFixed(1)} / 5.0` : ""}
                  </p>
                  <p>
                    <strong>Comments:</strong>{" "}
                    {mayaSubmission ? mayaSubmission.comments : ""}
                  </p>
                </div>
              </div>

              <form
                id="studentFeedbackForm"
                onSubmit={handleStudentSubmit}
                hidden={!(isStudent && !mayaSubmission)}
                className="flex flex-col gap-4"
              >
                <div id="studentRatingRows" className="flex flex-col gap-3">
                  {renderStarRows(
                    STUDENT_CRITERIA,
                    studentRatings,
                    setStudentRatings
                  )}
                </div>

                <div>
                  <label
                    htmlFor="studentComments"
                    className="block text-[13px] font-semibold text-text-main mb-1.5"
                  >
                    Additional Comments
                  </label>
                  <textarea
                    id="studentComments"
                    rows={3}
                    value={studentComments}
                    onChange={(e) => setStudentComments(e.target.value)}
                    placeholder="Share constructive feedback on team dynamics, milestones, and collaboration..."
                    className="w-full px-3.5 py-2.5 text-[13px] rounded-xl border border-border-subtle bg-surface-dim focus:bg-surface focus:border-primary focus:ring-1 focus:ring-primary resize-y"
                  ></textarea>
                </div>

                <div className="pt-2 flex items-center justify-between gap-3">
                  <p className="text-[11.5px] text-text-muted">
                    1–5 stars required for all 5 criteria
                  </p>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-surface text-[13px] font-semibold transition-colors inline-flex items-center gap-2 shrink-0"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      send
                    </span>
                    Submit Feedback
                  </button>
                </div>
              </form>
            </article>

            <article className="bg-surface border border-border-subtle rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col gap-5">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-border-subtle">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]">
                      workspace_premium
                    </span>
                  </div>
                  <div>
                    <h3 className="font-headline text-[17px] font-bold text-text-main">
                      Faculty Feedback
                    </h3>
                    <p className="text-[12.5px] text-text-secondary">
                      Mentor evaluation by Dr. Aris Thorne
                    </p>
                  </div>
                </div>
                <span
                  id="facultyFormStatusBadge"
                  className={
                    "px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0 " +
                    (facultySubmission
                      ? "bg-success-soft text-success-text"
                      : "bg-warning-soft text-warning-text")
                  }
                >
                  {facultySubmission ? "Submitted" : "Pending"}
                </span>
              </div>

              <div
                id="facultyFormAuthNotice"
                hidden={!(isStudent && !facultySubmitted)}
                className="p-4 rounded-xl bg-surface-dim border border-border-subtle flex items-start gap-3"
              >
                <span className="material-symbols-outlined text-[20px] text-primary mt-0.5">
                  shield_person
                </span>
                <div>
                  <p className="text-[13px] font-semibold text-text-main">
                    Assigned Faculty Mentor Only
                  </p>
                  <p className="text-[12px] text-text-secondary mt-0.5">
                    Only the assigned faculty mentor (
                    <strong className="text-text-main">Dr. Aris Thorne</strong>)
                    is authorized to submit Faculty Feedback. Switch to{" "}
                    <strong className="text-text-main">Faculty Mentor</strong>{" "}
                    view above to preview and submit this form.
                  </p>
                </div>
              </div>

              <div
                id="facultyFormSubmittedState"
                hidden={!facultySubmission}
                className="p-5 rounded-xl bg-success-soft/50 border border-success/25 flex flex-col gap-3"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="material-symbols-outlined text-[22px] text-success"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    verified
                  </span>
                  <div>
                    <p className="text-[14px] font-bold text-success-text">
                      Faculty Evaluation Submitted
                    </p>
                    <p className="text-[12px] text-text-secondary">
                      Official mentor review recorded for EcoRoute Transit App.
                    </p>
                  </div>
                </div>
                <div
                  id="facultySubmittedSummary"
                  className="p-3.5 rounded-lg bg-surface border border-border-subtle text-[12.5px] text-text-secondary flex flex-col gap-1.5"
                >
                  <p>
                    <strong>Evaluation Average:</strong>{" "}
                    {facultySubmission
                      ? `${facultySubmission.avg.toFixed(1)} / 5.0`
                      : ""}
                  </p>
                  <p>
                    <strong>Final Recommendation:</strong>{" "}
                    {facultySubmission ? facultySubmission.recommendation : ""}
                  </p>
                  <p>
                    <strong>Remarks:</strong>{" "}
                    {facultySubmission ? facultySubmission.remarks : ""}
                  </p>
                </div>
              </div>

              <form
                id="facultyFeedbackForm"
                onSubmit={handleFacultySubmit}
                hidden={!(role === "faculty" && !facultySubmission)}
                className="flex flex-col gap-4"
              >
                <div id="facultyRatingRows" className="flex flex-col gap-3">
                  {renderStarRows(
                    FACULTY_CRITERIA,
                    facultyRatings,
                    setFacultyRatings
                  )}
                </div>

                <div>
                  <label
                    htmlFor="facultyRemarks"
                    className="block text-[13px] font-semibold text-text-main mb-1.5"
                  >
                    Faculty Remarks
                  </label>
                  <textarea
                    id="facultyRemarks"
                    rows={3}
                    value={facultyRemarks}
                    onChange={(e) => setFacultyRemarks(e.target.value)}
                    placeholder="Summarize architectural rigor, execution quality, and areas for growth..."
                    className="w-full px-3.5 py-2.5 text-[13px] rounded-xl border border-border-subtle bg-surface-dim focus:bg-surface focus:border-primary focus:ring-1 focus:ring-primary resize-y"
                  ></textarea>
                </div>

                <div>
                  <label
                    htmlFor="facultyRecommendation"
                    className="block text-[13px] font-semibold text-text-main mb-1.5"
                  >
                    Final Recommendation
                  </label>
                  <select
                    id="facultyRecommendation"
                    value={facultyRecommendation}
                    onChange={(e) => setFacultyRecommendation(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-[13px] font-medium rounded-xl border border-border-subtle bg-surface-dim focus:bg-surface focus:border-primary focus:ring-1 focus:ring-primary"
                  >
                    {FACULTY_RECOMMENDATIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="pt-2 flex items-center justify-between gap-3">
                  <p className="text-[11.5px] text-text-muted">
                    One-time official mentor submission
                  </p>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-surface text-[13px] font-semibold transition-colors inline-flex items-center gap-2 shrink-0"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      verified
                    </span>
                    Submit Faculty Feedback
                  </button>
                </div>
              </form>
            </article>
          </section>
        </div>
      </main>

      <div
        id="feedbackToast"
        hidden={!toast}
        role="status"
        aria-live="polite"
        className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-text-main text-surface text-[12.5px] font-medium shadow-lg flex items-center gap-2"
      >
        <span className="material-symbols-outlined text-[18px] text-success">
          check_circle
        </span>
        <span id="feedbackToastText">{toast}</span>
      </div>

      <MainNav active="teams" />
    </div>
  );
}
