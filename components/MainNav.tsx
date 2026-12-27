import Link from "next/link";

export type MainNavKey =
  | "profile"
  | "marketplace"
  | "chat"
  | "teams"
  | "mentorship";

const items: {
  key: MainNavKey;
  href: string;
  label: string;
  icon: string;
}[] = [
  { key: "profile", href: "/profile", label: "Profile", icon: "person" },
  {
    key: "marketplace",
    href: "/marketplace",
    label: "Marketplace",
    icon: "storefront",
  },
  { key: "chat", href: "/chat", label: "Chat", icon: "chat_bubble" },
  { key: "teams", href: "/teams", label: "Teams", icon: "groups" },
  {
    key: "mentorship",
    href: "/mentorship",
    label: "Mentorship",
    icon: "school",
  },
];

export default function MainNav({ active }: { active: MainNavKey }) {
  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 left-0 right-0 z-50 h-16 bg-[#FFFFFF] border-t border-[#E2E8F0] shadow-[0_-2px_10px_rgba(15,23,42,0.04)]"
    >
      <div className="max-w-4xl mx-auto h-full px-2 sm:px-6 grid grid-cols-5 items-center gap-1">
        {items.map((item) => {
          const isActive = item.key === active;
          return (
            <Link
              key={item.key}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={
                "flex flex-col items-center justify-center py-1.5 rounded-xl transition-colors " +
                (isActive
                  ? "bg-[#DBEAFE] text-[#1E3A8A]"
                  : "text-[#64748B] hover:text-[#1E293B] hover:bg-[#F8FAFC]")
              }
            >
              <span
                className="material-symbols-outlined text-[20px]"
                style={
                  isActive
                    ? { fontVariationSettings: "'FILL' 1" }
                    : undefined
                }
              >
                {item.icon}
              </span>
              <span
                className={
                  "text-[11px] mt-0.5 " +
                  (isActive ? "font-bold" : "font-medium")
                }
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
