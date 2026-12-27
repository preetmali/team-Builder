"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import MainHeader from "@/components/MainHeader";
import MainNav from "@/components/MainNav";

type SettingsTab = "profile" | "notifications" | "security" | "preferences";

type ProfileForm = {
  fullName: string;
  collegeEmail: string;
  universityName: string;
  department: string;
  enrollmentNumber: string;
  semester: string;
  pronouns: string;
  bio: string;
};

type NotificationKey =
  | "teamInvites"
  | "chatMentions"
  | "mentorFeedback"
  | "projectUpdates"
  | "weeklyDigest"
  | "productUpdates";

type PreferenceKey =
  | "defaultLanding"
  | "density"
  | "timezone"
  | "profileVisibility"
  | "showOnlineStatus";

type Preferences = {
  defaultLanding: "mentorship" | "marketplace" | "teams" | "chat";
  density: "comfortable" | "compact";
  timezone: string;
  profileVisibility: "campus" | "team" | "private";
  showOnlineStatus: boolean;
};

const TABS: { id: SettingsTab; label: string; icon: string }[] = [
  { id: "profile", label: "Profile", icon: "person" },
  { id: "notifications", label: "Notifications", icon: "notifications" },
  { id: "security", label: "Security", icon: "shield_lock" },
  { id: "preferences", label: "Preferences", icon: "tune" },
];

const NOTIFICATION_GROUPS: {
  title: string;
  items: {
    key: NotificationKey;
    title: string;
    desc: string;
    icon: string;
  }[];
}[] = [
  {
    title: "Collaboration",
    items: [
      {
        key: "teamInvites",
        title: "Team invitations",
        desc: "Get notified when a team invites you to join a project.",
        icon: "group_add",
      },
      {
        key: "chatMentions",
        title: "Chat mentions & messages",
        desc: "Alerts for mentions, direct messages, and active team threads.",
        icon: "chat_bubble",
      },
      {
        key: "mentorFeedback",
        title: "Mentor feedback & endorsements",
        desc: "Updates when faculty submit evaluations or verify your skills.",
        icon: "workspace_premium",
      },
    ],
  },
  {
    title: "Activity & Updates",
    items: [
      {
        key: "projectUpdates",
        title: "Project milestones & deadlines",
        desc: "Reminders for sprints, reviews, and upcoming deliverables.",
        icon: "rocket_launch",
      },
      {
        key: "weeklyDigest",
        title: "Weekly campus digest",
        desc: "A Monday summary of team activity, new pitches, and feedback.",
        icon: "mark_email_read",
      },
      {
        key: "productUpdates",
        title: "Team Builder product updates",
        desc: "Occasional notes about new features and workspace improvements.",
        icon: "auto_awesome",
      },
    ],
  },
];

const inputClass =
  "w-full px-3.5 py-2.5 text-[13px] rounded-xl border border-border-subtle bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors";
const labelClass =
  "block font-label-md text-label-md text-on-surface mb-1.5";

function ToggleSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border-2 border-transparent transition-colors focus:outline-none focus:ring-2 focus:ring-primary-container focus:ring-offset-2 " +
        (checked ? "bg-primary-container" : "bg-surface-container-highest")
      }
    >
      <span
        className={
          "pointer-events-none inline-block h-5 w-5 rounded-full bg-surface-container-lowest shadow-sm transition-transform " +
          (checked ? "translate-x-5" : "translate-x-0")
        }
      />
    </button>
  );
}

function PasswordVisibilityButton({
  visible,
  onToggle,
  label,
}: {
  visible: boolean;
  onToggle: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={visible ? `Hide ${label}` : `Show ${label}`}
      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface p-1 rounded-md transition-colors"
    >
      <span className="material-symbols-outlined text-[18px]">
        {visible ? "visibility_off" : "visibility"}
      </span>
    </button>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const [profile, setProfile] = useState<ProfileForm>({
    fullName: "Maya Lin",
    collegeEmail: "maya.lin@stanford.edu",
    universityName: "Stanford University",
    department: "Computer Science",
    enrollmentNumber: "EN-2025-0418",
    semester: "5",
    pronouns: "She / Her",
    bio: "Building accessible campus tools and climate-positive transit systems with cross-functional teams.",
  });
  const [profileError, setProfileError] = useState("");

  const [notifications, setNotifications] = useState<
    Record<NotificationKey, boolean>
  >({
    teamInvites: true,
    chatMentions: true,
    mentorFeedback: true,
    projectUpdates: true,
    weeklyDigest: false,
    productUpdates: false,
  });

  const [twoFactor, setTwoFactor] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [securityError, setSecurityError] = useState("");

  const [preferences, setPreferences] = useState<Preferences>({
    defaultLanding: "mentorship",
    density: "comfortable",
    timezone: "America/Los_Angeles",
    profileVisibility: "campus",
    showOnlineStatus: true,
  });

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

  function updateProfile<K extends keyof ProfileForm>(
    key: K,
    value: ProfileForm[K]
  ) {
    setProfile((prev) => ({ ...prev, [key]: value }));
    if (profileError) setProfileError("");
  }

  function handleProfileSave(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const required = [
      profile.fullName,
      profile.collegeEmail,
      profile.universityName,
      profile.department,
      profile.enrollmentNumber,
    ];

    if (required.some((value) => !value.trim())) {
      setProfileError("Please complete all required academic profile fields.");
      return;
    }
    if (!emailRegex.test(profile.collegeEmail.trim())) {
      setProfileError("Please enter a valid college email address.");
      return;
    }

    setProfileError("");
    showToast("Profile settings saved successfully.");
  }

  function toggleNotification(key: NotificationKey) {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function updatePreference<K extends PreferenceKey>(
    key: K,
    value: Preferences[K]
  ) {
    setPreferences((prev) => ({ ...prev, [key]: value }));
  }

  function handlePasswordSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!currentPassword || !newPassword || !confirmPassword) {
      setSecurityError("Please fill in all password fields.");
      return;
    }
    if (newPassword.length < 8) {
      setSecurityError("New password must be at least 8 characters.");
      return;
    }
    if (newPassword === currentPassword) {
      setSecurityError("New password must be different from your current password.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setSecurityError("New passwords do not match.");
      return;
    }

    setSecurityError("");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setShowCurrent(false);
    setShowNew(false);
    setShowConfirm(false);
    showToast("Password updated successfully.");
  }

  function toggleTwoFactor() {
    const next = !twoFactor;
    setTwoFactor(next);
    showToast(
      next
        ? "Two-factor authentication enabled."
        : "Two-factor authentication disabled."
    );
  }

  return (
    <div className="theme-main bg-surface font-body-md text-body-md text-on-surface flex flex-col min-h-[884px]">
      <MainHeader subtitle="Settings" />

      <main className="flex-1 flex flex-col relative w-full pt-16 pb-24 bg-surface">
        <div className="w-full max-w-5xl mx-auto px-margin pt-6 flex flex-col gap-space-lg">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div>
              <Link
                href="/profile"
                className="inline-flex items-center gap-1.5 font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">
                  arrow_back
                </span>
                Back to Profile
              </Link>
              <h1 className="font-headline-md text-headline-md text-on-surface font-bold tracking-tight mt-2">
                Account Settings
              </h1>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                Manage your Team Builder profile, notifications, security, and
                workspace preferences.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm self-start sm:self-auto">
              <span
                className="material-symbols-outlined text-[16px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                verified_user
              </span>
              Verified Campus Account
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)] gap-space-lg items-start">
            <aside
              role="tablist"
              aria-label="Settings sections"
              className="bg-surface-container-lowest rounded-xl shadow-sm p-2 flex flex-row lg:flex-col gap-1 overflow-x-auto lg:sticky lg:top-20"
            >
              {TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`settings-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`settings-panel-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={
                      "flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left font-label-md text-label-md whitespace-nowrap transition-colors " +
                      (isActive
                        ? "bg-primary-fixed text-primary-container font-bold"
                        : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface")
                    }
                  >
                    <span
                      className="material-symbols-outlined text-[19px]"
                      style={
                        isActive
                          ? { fontVariationSettings: "'FILL' 1" }
                          : undefined
                      }
                    >
                      {tab.icon}
                    </span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </aside>

            <section
              id={`settings-panel-${activeTab}`}
              role="tabpanel"
              aria-labelledby={`settings-tab-${activeTab}`}
              className="bg-surface-container-lowest rounded-xl shadow-sm p-4 sm:p-6 flex flex-col gap-space-md min-w-0"
            >
              {activeTab === "profile" && (
                <>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-border-subtle">
                    <div>
                      <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                        Profile Information
                      </h2>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                        Keep your academic details and public builder profile up
                        to date.
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <img
                        src="/images/avatars/maya-lin.svg"
                        alt="Maya Lin"
                        className="w-14 h-14 rounded-xl object-cover border border-border-subtle shadow-sm"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          showToast(
                            "Photo uploads are not available in this frontend preview."
                          )
                        }
                        className="px-3 py-2 rounded-lg bg-surface-container-high text-on-surface font-label-md text-label-md hover:bg-surface-container transition-colors"
                      >
                        Change Photo
                      </button>
                    </div>
                  </div>

                  <form
                    onSubmit={handleProfileSave}
                    noValidate
                    className="flex flex-col gap-space-md"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="settingsFullName" className={labelClass}>
                          Full Name
                        </label>
                        <input
                          id="settingsFullName"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          value={profile.fullName}
                          onChange={(e) =>
                            updateProfile("fullName", e.target.value)
                          }
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="settingsCollegeEmail"
                          className={labelClass}
                        >
                          College Email Address
                        </label>
                        <input
                          id="settingsCollegeEmail"
                          name="collegeEmail"
                          type="email"
                          autoComplete="email"
                          value={profile.collegeEmail}
                          onChange={(e) =>
                            updateProfile("collegeEmail", e.target.value)
                          }
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="settingsUniversity"
                          className={labelClass}
                        >
                          College / University Name
                        </label>
                        <input
                          id="settingsUniversity"
                          name="universityName"
                          type="text"
                          autoComplete="organization"
                          value={profile.universityName}
                          onChange={(e) =>
                            updateProfile("universityName", e.target.value)
                          }
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="settingsDepartment"
                          className={labelClass}
                        >
                          Department
                        </label>
                        <input
                          id="settingsDepartment"
                          name="department"
                          type="text"
                          value={profile.department}
                          onChange={(e) =>
                            updateProfile("department", e.target.value)
                          }
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="settingsEnrollment"
                          className={labelClass}
                        >
                          Enrollment Number
                        </label>
                        <input
                          id="settingsEnrollment"
                          name="enrollmentNumber"
                          type="text"
                          value={profile.enrollmentNumber}
                          onChange={(e) =>
                            updateProfile("enrollmentNumber", e.target.value)
                          }
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="settingsSemester"
                          className={labelClass}
                        >
                          Current Semester
                        </label>
                        <select
                          id="settingsSemester"
                          name="semester"
                          value={profile.semester}
                          onChange={(e) =>
                            updateProfile("semester", e.target.value)
                          }
                          className={inputClass}
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8].map((semester) => (
                            <option key={semester} value={String(semester)}>
                              Semester {semester}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="settingsPronouns" className={labelClass}>
                          Pronouns{" "}
                          <span className="font-normal text-on-surface-variant">
                            (optional)
                          </span>
                        </label>
                        <input
                          id="settingsPronouns"
                          name="pronouns"
                          type="text"
                          value={profile.pronouns}
                          onChange={(e) =>
                            updateProfile("pronouns", e.target.value)
                          }
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="settingsRole" className={labelClass}>
                          Account Role
                        </label>
                        <input
                          id="settingsRole"
                          name="role"
                          type="text"
                          value="Student Builder"
                          readOnly
                          className={
                            inputClass + " bg-surface-container-low cursor-not-allowed"
                          }
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="settingsBio" className={labelClass}>
                        Builder Bio
                      </label>
                      <textarea
                        id="settingsBio"
                        name="bio"
                        rows={3}
                        maxLength={240}
                        value={profile.bio}
                        onChange={(e) =>
                          updateProfile("bio", e.target.value)
                        }
                        placeholder="Share what you build, explore, and care about..."
                        className={inputClass + " resize-y"}
                      />
                      <p className="font-body-sm text-body-sm text-on-surface-variant text-right mt-1 tabular-nums">
                        {profile.bio.length}/240
                      </p>
                    </div>

                    <div
                      role="alert"
                      hidden={!profileError}
                      className="p-3 rounded-lg bg-error-container text-on-error-container font-label-md text-label-md flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        error
                      </span>
                      <span>{profileError}</span>
                    </div>

                    <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-4 border-t border-border-subtle">
                      <Link
                        href="/profile"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-border-subtle text-on-surface font-label-md text-label-md hover:bg-surface-container-low transition-colors"
                      >
                        <span className="material-symbols-outlined text-[17px]">
                          visibility
                        </span>
                        View Public Profile
                      </Link>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg hover:opacity-90 transition-opacity shadow-sm"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          save
                        </span>
                        Save Changes
                      </button>
                    </div>
                  </form>
                </>
              )}

              {activeTab === "notifications" && (
                <>
                  <div className="pb-4 border-b border-border-subtle">
                    <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Notification Preferences
                    </h2>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      Choose which updates reach you across email and in-app
                      alerts.
                    </p>
                  </div>

                  <div className="flex flex-col gap-space-md">
                    {NOTIFICATION_GROUPS.map((group) => (
                      <div key={group.title} className="flex flex-col gap-2">
                        <h3 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                          {group.title}
                        </h3>
                        <div className="rounded-xl border border-border-subtle bg-surface-container-lowest overflow-hidden divide-y divide-border-subtle">
                          {group.items.map((item) => (
                            <div
                              key={item.key}
                              className="p-3.5 flex items-center justify-between gap-4"
                            >
                              <div className="flex items-start gap-3 min-w-0">
                                <div className="w-9 h-9 rounded-lg bg-surface-container-low text-primary-container flex items-center justify-center shrink-0">
                                  <span className="material-symbols-outlined text-[19px]">
                                    {item.icon}
                                  </span>
                                </div>
                                <div className="min-w-0">
                                  <p className="font-label-md text-label-md text-on-surface">
                                    {item.title}
                                  </p>
                                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                                    {item.desc}
                                  </p>
                                </div>
                              </div>
                              <ToggleSwitch
                                checked={notifications[item.key]}
                                onChange={() => toggleNotification(item.key)}
                                label={item.title}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-4 border-t border-border-subtle">
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Critical academic and security alerts are always delivered.
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        showToast("Notification preferences saved.")
                      }
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg hover:opacity-90 transition-opacity shadow-sm shrink-0"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        notifications_active
                      </span>
                      Save Notification Settings
                    </button>
                  </div>
                </>
              )}

              {activeTab === "security" && (
                <>
                  <div className="pb-4 border-b border-border-subtle">
                    <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Password &amp; Security
                    </h2>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      Update your password and manage how your account is
                      protected.
                    </p>
                  </div>

                  <form
                    onSubmit={handlePasswordSubmit}
                    noValidate
                    className="flex flex-col gap-4"
                  >
                    <div>
                      <label
                        htmlFor="settingsCurrentPassword"
                        className={labelClass}
                      >
                        Current Password
                      </label>
                      <div className="relative">
                        <input
                          id="settingsCurrentPassword"
                          name="currentPassword"
                          type={showCurrent ? "text" : "password"}
                          autoComplete="current-password"
                          value={currentPassword}
                          onChange={(e) => {
                            setCurrentPassword(e.target.value);
                            if (securityError) setSecurityError("");
                          }}
                          placeholder="Enter current password"
                          className={inputClass + " pr-10"}
                        />
                        <PasswordVisibilityButton
                          visible={showCurrent}
                          onToggle={() => setShowCurrent((v) => !v)}
                          label="current password"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="settingsNewPassword"
                          className={labelClass}
                        >
                          New Password
                        </label>
                        <div className="relative">
                          <input
                            id="settingsNewPassword"
                            name="newPassword"
                            type={showNew ? "text" : "password"}
                            autoComplete="new-password"
                            value={newPassword}
                            onChange={(e) => {
                              setNewPassword(e.target.value);
                              if (securityError) setSecurityError("");
                            }}
                            placeholder="At least 8 characters"
                            className={inputClass + " pr-10"}
                          />
                          <PasswordVisibilityButton
                            visible={showNew}
                            onToggle={() => setShowNew((v) => !v)}
                            label="new password"
                          />
                        </div>
                      </div>
                      <div>
                        <label
                          htmlFor="settingsConfirmPassword"
                          className={labelClass}
                        >
                          Confirm New Password
                        </label>
                        <div className="relative">
                          <input
                            id="settingsConfirmPassword"
                            name="confirmPassword"
                            type={showConfirm ? "text" : "password"}
                            autoComplete="new-password"
                            value={confirmPassword}
                            onChange={(e) => {
                              setConfirmPassword(e.target.value);
                              if (securityError) setSecurityError("");
                            }}
                            placeholder="Re-enter new password"
                            className={inputClass + " pr-10"}
                          />
                          <PasswordVisibilityButton
                            visible={showConfirm}
                            onToggle={() => setShowConfirm((v) => !v)}
                            label="confirm password"
                          />
                        </div>
                      </div>
                    </div>

                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Use at least 8 characters with a mix of letters, numbers,
                      and symbols.
                    </p>

                    <div
                      role="alert"
                      hidden={!securityError}
                      className="p-3 rounded-lg bg-error-container text-on-error-container font-label-md text-label-md flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        error
                      </span>
                      <span>{securityError}</span>
                    </div>

                    <div className="flex justify-end pt-1">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg hover:opacity-90 transition-opacity shadow-sm"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          lock_reset
                        </span>
                        Update Password
                      </button>
                    </div>
                  </form>

                  <div className="pt-4 border-t border-border-subtle flex flex-col gap-3">
                    <div className="p-3.5 rounded-xl bg-surface-container-low flex items-center justify-between gap-4">
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-lg bg-surface-container-lowest text-primary-container flex items-center justify-center shrink-0 shadow-sm">
                          <span className="material-symbols-outlined text-[19px]">
                            security
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="font-label-md text-label-md text-on-surface">
                            Two-factor authentication
                          </p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                            Require a verification code from your authenticator
                            app when signing in on a new device.
                          </p>
                        </div>
                      </div>
                      <ToggleSwitch
                        checked={twoFactor}
                        onChange={toggleTwoFactor}
                        label="Two-factor authentication"
                      />
                    </div>

                    <div className="p-3.5 rounded-xl bg-surface-container-low flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="material-symbols-outlined text-[22px] text-primary-container shrink-0">
                          computer
                        </span>
                        <div className="min-w-0">
                          <p className="font-label-md text-label-md text-on-surface">
                            Chrome on Windows
                          </p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            This device • Active now
                          </p>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm self-start sm:self-auto">
                        Current Session
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          showToast("Other sessions have been signed out.")
                        }
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-border-subtle text-on-surface font-label-md text-label-md hover:bg-surface-container-low transition-colors"
                      >
                        <span className="material-symbols-outlined text-[17px]">
                          devices
                        </span>
                        Sign Out Other Sessions
                      </button>
                      <Link
                        href="/login"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-error/30 text-error font-label-md text-label-md hover:bg-error-container/60 transition-colors"
                      >
                        <span className="material-symbols-outlined text-[17px]">
                          logout
                        </span>
                        Sign Out
                      </Link>
                    </div>
                  </div>
                </>
              )}

              {activeTab === "preferences" && (
                <>
                  <div className="pb-4 border-b border-border-subtle">
                    <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Workspace Preferences
                    </h2>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      Personalize where Team Builder opens and how your presence
                      is shown.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="settingsLanding"
                        className={labelClass}
                      >
                        Default Landing Page
                      </label>
                      <select
                        id="settingsLanding"
                        value={preferences.defaultLanding}
                        onChange={(e) =>
                          updatePreference(
                            "defaultLanding",
                            e.target.value as Preferences["defaultLanding"]
                          )
                        }
                        className={inputClass}
                      >
                        <option value="mentorship">
                          Faculty Mentorship Portal
                        </option>
                        <option value="marketplace">
                          Project Marketplace
                        </option>
                        <option value="teams">Team Discovery Hub</option>
                        <option value="chat">Team Builder Chat</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="settingsDensity"
                        className={labelClass}
                      >
                        Display Density
                      </label>
                      <select
                        id="settingsDensity"
                        value={preferences.density}
                        onChange={(e) =>
                          updatePreference(
                            "density",
                            e.target.value as Preferences["density"]
                          )
                        }
                        className={inputClass}
                      >
                        <option value="comfortable">
                          Comfortable (default)
                        </option>
                        <option value="compact">
                          Compact — more content on screen
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="settingsTimezone"
                        className={labelClass}
                      >
                        Timezone
                      </label>
                      <select
                        id="settingsTimezone"
                        value={preferences.timezone}
                        onChange={(e) =>
                          updatePreference("timezone", e.target.value)
                        }
                        className={inputClass}
                      >
                        <option value="America/Los_Angeles">
                          Pacific Time (US &amp; Canada)
                        </option>
                        <option value="America/Denver">
                          Mountain Time (US &amp; Canada)
                        </option>
                        <option value="America/Chicago">
                          Central Time (US &amp; Canada)
                        </option>
                        <option value="America/New_York">
                          Eastern Time (US &amp; Canada)
                        </option>
                        <option value="Europe/London">London (GMT)</option>
                        <option value="Asia/Kolkata">
                          India Standard Time
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="settingsVisibility"
                        className={labelClass}
                      >
                        Profile Visibility
                      </label>
                      <select
                        id="settingsVisibility"
                        value={preferences.profileVisibility}
                        onChange={(e) =>
                          updatePreference(
                            "profileVisibility",
                            e.target.value as Preferences["profileVisibility"]
                          )
                        }
                        className={inputClass}
                      >
                        <option value="campus">
                          Campus community (recommended)
                        </option>
                        <option value="team">
                          Team members &amp; assigned mentors only
                        </option>
                        <option value="private">Only me</option>
                      </select>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-surface-container-low flex items-center justify-between gap-4">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-surface-container-lowest text-primary-container flex items-center justify-center shrink-0 shadow-sm">
                        <span className="material-symbols-outlined text-[19px]">
                          visibility
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="font-label-md text-label-md text-on-surface">
                          Show online status
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                          Let teammates see when you are available for quick
                          collaboration.
                        </p>
                      </div>
                    </div>
                    <ToggleSwitch
                      checked={preferences.showOnlineStatus}
                      onChange={() =>
                        updatePreference(
                          "showOnlineStatus",
                          !preferences.showOnlineStatus
                        )
                      }
                      label="Show online status"
                    />
                  </div>

                  <div className="flex justify-end pt-4 border-t border-border-subtle">
                    <button
                      type="button"
                      onClick={() =>
                        showToast("Workspace preferences saved.")
                      }
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg hover:opacity-90 transition-opacity shadow-sm"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        save
                      </span>
                      Save Preferences
                    </button>
                  </div>
                </>
              )}
            </section>
          </div>
        </div>

        <div
          id="settingsToast"
          hidden={!toast}
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-3 rounded-xl bg-inverse-surface text-inverse-on-surface shadow-xl flex items-center gap-2.5 max-w-[calc(100vw-2rem)]"
        >
          <span
            className="material-symbols-outlined text-[20px] text-secondary-fixed shrink-0"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            check_circle
          </span>
          <span className="font-label-md text-label-md">{toast}</span>
        </div>
      </main>

      <MainNav active="profile" />
    </div>
  );
}
