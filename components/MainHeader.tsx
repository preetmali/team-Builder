import Link from "next/link";

export default function MainHeader({
  subtitle,
  showSettings = false,
}: {
  subtitle: string;
  showSettings?: boolean;
}) {
  return (
    <header className="fixed top-0 w-full z-50 pt-safe bg-surface/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
      <div className="h-16 px-margin flex items-center justify-between">
        <Link href="/mentorship" className="flex items-center gap-space-sm">
          <img
            alt="Nexus Logo"
            className="h-8 w-auto object-contain"
            src="/images/nexus-logo.png"
          />
          <div className="flex flex-col">
            <span className="font-headline-sm text-headline-sm text-on-surface font-bold tracking-tight">
              Nexus
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              {subtitle}
            </span>
          </div>
        </Link>
        <div className="flex items-center gap-space-xs">
          <button
            aria-label="Notifications"
            className="relative w-11 h-11 flex items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/60 transition-colors"
          >
            <span className="material-symbols-outlined text-[22px]">
              notifications
            </span>
            <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary ring-2 ring-surface" />
          </button>
          {showSettings && (
            <Link
              aria-label="Settings"
              href="/settings"
              className="w-11 h-11 flex items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/60 transition-colors"
            >
              <span className="material-symbols-outlined text-[22px]">
                settings
              </span>
            </Link>
          )}
          <Link
            aria-label="User Profile Avatar"
            href="/profile"
            className="w-11 h-11 flex items-center justify-center rounded-full"
          >
            <img
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover ring-2 ring-primary/20"
              src="/images/avatars/maya-lin.svg"
            />
          </Link>
        </div>
      </div>
    </header>
  );
}
