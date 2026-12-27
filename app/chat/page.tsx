"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import MainNav from "@/components/MainNav";

type Status = "online" | "offline" | "none";

type Conversation = {
  id: string;
  name: string;
  meta: string;
  initials: string;
  time: string;
  preview: string;
  unread: number;
  status: Status;
  avatarClass: string;
};

type ChatMessage = {
  id: string;
  kind: "received" | "sent";
  author: string;
  avatar: string;
  time: string;
  role?: string;
  roleClass?: string;
  text: string;
  quote?: { name: string; text: string };
  attachment?: { name: string; meta: string };
  image?: { file: string; meta: string };
  code?: boolean;
};

const CONVERSATIONS: Conversation[] = [
  {
    id: "ac",
    name: "AI Career Recommendation",
    meta: "CS-4820 Senior Capstone • 5 members",
    initials: "AC",
    time: "10:42 AM",
    preview: "Dr. Chen: Upload the v2 evaluatio...",
    unread: 0,
    status: "online",
    avatarClass: "bg-primary text-surface",
  },
  {
    id: "sc",
    name: "Smart Campus Management",
    meta: "EE-4105 IoT Systems • 4 members",
    initials: "SC",
    time: "10:18 AM",
    preview: "Liam: IoT energy sensor API i...",
    unread: 2,
    status: "online",
    avatarClass: "bg-secondary text-primary",
  },
  {
    id: "ml",
    name: "Machine Learning Research",
    meta: "CS-5210 Applied NLP • 6 members",
    initials: "ML",
    time: "Yesterday",
    preview: "Prof. Patel: Review the transf...",
    unread: 1,
    status: "none",
    avatarClass: "bg-secondary text-primary",
  },
  {
    id: "er",
    name: "EcoRoute Transit App",
    meta: "CS-3600 Product Studio • 4 members",
    initials: "ER",
    time: "Mon",
    preview: "No faculty assigned yet • Group ac...",
    unread: 0,
    status: "offline",
    avatarClass: "bg-slate-100 text-slate-600",
  },
];

const BASE_MESSAGES: ChatMessage[] = [
  {
    id: "m1",
    kind: "received",
    author: "Dr. Elena Chen",
    avatar: "/images/avatars/elena-chen.svg",
    time: "09:45 AM",
    role: "Faculty Mentor",
    roleClass:
      "px-2 py-0.5 rounded-full bg-secondary text-primary text-[10px] font-semibold",
    text: "Good morning team. I reviewed your Sprint 3 architecture notes—here is the updated midterm rubric PDF for Friday's departmental review.",
    attachment: {
      name: "Capstone_Midterm_Evaluation.pdf",
      meta: "2.4 MB • PDF",
    },
  },
  {
    id: "m2",
    kind: "received",
    author: "Maya Lin",
    avatar: "/images/avatars/maya-lin.svg",
    time: "10:04 AM",
    role: "Team Leader",
    roleClass:
      "px-2 py-0.5 rounded-full bg-secondary-soft border border-secondary text-primary text-[10px] font-semibold",
    text: "Thanks Dr. Chen! Alex, can you share the FastAPI recommendation route schema so Jordan can wire the React course-match cards?",
  },
  {
    id: "m3",
    kind: "sent",
    author: "Alex Rivera (You)",
    avatar: "/images/avatars/alex-rivera.svg",
    time: "10:10 AM",
    text: "Just pushed the endpoint to /feat/career-api. Here is the FastAPI response model:",
    quote: {
      name: "Maya Lin",
      text: "Alex, can you share the FastAPI recommendation route schema...",
    },
    code: true,
  },
  {
    id: "m4",
    kind: "received",
    author: "Priya Nair",
    avatar: "/images/avatars/priya-nair.svg",
    time: "10:36 AM",
    text: "Updated precision-recall curve for our fine-tuned transcript embedding model—top-5 accuracy reached 91.4%.",
    image: { file: "precision_recall_v2.jpg", meta: "486 KB" },
  },
];

const DOC_CODE = `@router.post("/api/v1/recommendations", response_model=List[CareerMatch])
async def match_careers(profile: StudentTranscriptIn):
    embeddings = await encoder.embed_courses(profile.completed_courses)
    return ranker.top_k(embeddings, k=5)`;

function searchableText(m: ChatMessage) {
  return [
    m.author,
    m.role ?? "",
    m.text,
    m.quote?.name ?? "",
    m.quote?.text ?? "",
    m.attachment?.name ?? "",
    m.attachment?.meta ?? "",
    m.image?.file ?? "",
    m.image?.meta ?? "",
    m.code ? DOC_CODE : "",
  ]
    .join(" ")
    .toLowerCase();
}

export default function ChatPage() {
  const [activeId, setActiveId] = useState("ac");
  const [unread, setUnread] = useState<Record<string, number>>(() =>
    Object.fromEntries(CONVERSATIONS.map((c) => [c.id, c.unread]))
  );
  const [convSearch, setConvSearch] = useState("");
  const [msgSearch, setMsgSearch] = useState("");
  const [drawer, setDrawer] = useState<"chats" | "details" | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [fileAccept, setFileAccept] = useState(".pdf,.doc,.docx,.txt");
  const [filePickerKey, setFilePickerKey] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const feedRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const active = CONVERSATIONS.find((c) => c.id === activeId) ?? CONVERSATIONS[0];
  const allMessages = [...BASE_MESSAGES, ...messages];

  const filteredConversations = CONVERSATIONS.filter((c) => {
    const q = convSearch.trim().toLowerCase();
    if (!q) return true;
    return [c.name, c.meta, c.preview, c.initials, c.time]
      .join(" ")
      .toLowerCase()
      .includes(q);
  });

  const msgQuery = msgSearch.trim().toLowerCase();

  function selectConversation(c: Conversation) {
    setActiveId(c.id);
    setUnread((prev) => ({ ...prev, [c.id]: 0 }));
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setDrawer(null);
    }
  }

  function chooseFile(accept: string) {
    setFileAccept(accept);
    setFilePickerKey((k) => k + 1);
    window.setTimeout(() => fileInputRef.current?.click(), 0);
  }

  function toggleDetails() {
    setDrawer((current) => {
      const isOpen = current === "details";
      return isOpen ? null : "details";
    });
  }

  function startReply(author: string) {
    setReplyTo(author);
    inputRef.current?.focus();
  }

  function submitMessage(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    const next: ChatMessage = {
      id: "sent-" + Date.now(),
      kind: "sent",
      author: "Alex Rivera (You)",
      avatar: "/images/avatars/alex-rivera.svg",
      time: "Just now",
      text,
      quote: replyTo
        ? {
            name: replyTo,
            text: "Replying to " + replyTo,
          }
        : undefined,
    };
    setMessages((prev) => [...prev, next]);
    setInput("");
    setReplyTo(null);
    window.setTimeout(() => {
      if (feedRef.current) {
        feedRef.current.scrollTop = feedRef.current.scrollHeight;
      }
    }, 0);
  }

  return (
    <div className="theme-chat bg-background font-body text-text-main min-h-[1024px] flex flex-col antialiased selection:bg-secondary selection:text-primary">
      <div className="flex-1 min-h-[1024px] pb-16 grid grid-cols-1 md:grid-cols-[276px_minmax(0,1fr)] lg:grid-cols-[288px_minmax(0,1fr)_308px] xl:grid-cols-[300px_minmax(0,1fr)_324px] relative">
        <aside
          id="conversationsSidebar"
          className={
            "flex-col bg-surface border-r border-border-subtle min-h-[1024px] z-30 " +
            (drawer === "chats"
              ? "fixed inset-y-0 left-0 w-72 shadow-xl flex"
              : "hidden md:flex")
          }
        >
          <div className="px-4 pt-5 pb-3.5 border-b border-border-subtle/70">
            <div className="flex items-center justify-between mb-3.5">
              <h1 className="font-headline text-[18px] font-bold text-text-main tracking-tight">
                My Team Chats
              </h1>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-secondary text-primary tabular-nums">
                4 Teams
              </span>
            </div>
            <div className="relative">
              <span className="material-symbols-outlined text-[18px] text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                search
              </span>
              <input
                id="conversationSearch"
                type="text"
                value={convSearch}
                onChange={(e) => setConvSearch(e.target.value)}
                placeholder="Search conversations..."
                aria-label="Search conversations"
                className="w-full pl-9 pr-3 py-2 text-[13px] bg-background border border-border-subtle rounded-lg text-text-main placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              />
            </div>
          </div>

          <div
            id="conversationList"
            className="flex-1 overflow-y-auto thin-scroll p-2.5 flex flex-col gap-1.5"
          >
            {filteredConversations.map((c) => {
              const isActive = c.id === activeId;
              const count = unread[c.id] ?? 0;
              return (
                <button
                  key={c.id}
                  type="button"
                  data-team-id={c.id}
                  data-team-name={c.name}
                  data-team-meta={c.meta}
                  data-team-initials={c.initials}
                  onClick={() => selectConversation(c)}
                  className={
                    "conversation-item w-full text-left p-2.5 rounded-xl flex items-start gap-3 transition-colors border " +
                    (isActive
                      ? "bg-secondary-soft border-primary/20 shadow-sm"
                      : "hover:bg-background border-transparent")
                  }
                >
                  <div className="relative shrink-0">
                    <div
                      className={
                        "w-10 h-10 rounded-xl flex items-center justify-center font-headline font-bold text-[13px] tracking-wide " +
                        c.avatarClass
                      }
                    >
                      {c.initials}
                    </div>
                    {c.status === "online" && (
                      <span
                        className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-success ring-2 ring-surface"
                        title="Online"
                      ></span>
                    )}
                    {c.status === "offline" && (
                      <span
                        className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-slate-300 ring-2 ring-surface"
                        title="Offline"
                      ></span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[13px] text-text-main truncate">
                        {c.name}
                      </span>
                      <span
                        className={
                          "text-[11px] shrink-0 tabular-nums " +
                          (isActive
                            ? "font-medium text-primary"
                            : "text-text-muted")
                        }
                      >
                        {c.time}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-0.5">
                      <p
                        className={
                          "text-[12px] truncate " +
                          (isActive ? "text-slate-600" : "text-text-muted")
                        }
                      >
                        {c.preview}
                      </p>
                      {count > 0 && (
                        <span className="unread-badge inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-primary text-surface text-[10px] font-bold shrink-0 tabular-nums">
                          {count}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="p-3.5 border-t border-border-subtle bg-background/60">
            <div className="flex items-start gap-2.5 text-[11px] leading-relaxed text-text-muted">
              <span className="material-symbols-outlined text-[16px] text-text-muted shrink-0 mt-0.5">
                verified_user
              </span>
              <p>
                Dedicated team chats are created automatically when a project
                team forms—no duplicates.
              </p>
            </div>
          </div>
        </aside>

        <main className="flex flex-col min-w-0 bg-background min-h-[calc(1024px-4rem)]">
          <header className="sticky top-0 z-20 bg-surface border-b border-border-subtle px-4 lg:px-5 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <button
                id="mobileChatsBtn"
                type="button"
                aria-label="Open team chats"
                onClick={() => setDrawer("chats")}
                className="md:hidden w-9 h-9 rounded-lg border border-border-subtle bg-surface flex items-center justify-center text-text-main hover:bg-background shrink-0"
              >
                <span className="material-symbols-outlined text-[20px]">
                  forum
                </span>
              </button>

              <div
                id="activeTeamAvatar"
                className={
                  "w-10 h-10 rounded-xl flex items-center justify-center font-headline font-bold text-[13px] shrink-0 " +
                  active.avatarClass
                }
              >
                {active.initials}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h2
                    id="activeTeamName"
                    className="font-headline text-[15px] font-bold text-text-main truncate"
                  >
                    {active.name}
                  </h2>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-green-50 border border-green-200 text-[11px] font-semibold text-green-700 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-success"></span>
                    4 online
                  </span>
                </div>
                <p
                  id="activeTeamMeta"
                  className="text-[12px] text-text-muted truncate"
                >
                  {active.meta}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="relative hidden sm:block w-48 lg:w-52">
                <span className="material-symbols-outlined text-[16px] text-text-muted absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
                  search
                </span>
                <input
                  id="messageSearch"
                  type="text"
                  value={msgSearch}
                  onChange={(e) => setMsgSearch(e.target.value)}
                  placeholder="Search messages..."
                  aria-label="Search messages"
                  className="w-full pl-8 pr-3 py-1.5 text-[12px] bg-background border border-border-subtle rounded-lg text-text-main placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                />
              </div>
              <Link
                href="/settings"
                aria-label="Chat settings"
                className="w-8 h-8 rounded-lg bg-secondary-soft text-primary hover:bg-secondary flex items-center justify-center transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">
                  settings
                </span>
              </Link>
              <button
                id="toggleDetailsBtn"
                type="button"
                aria-label="Toggle team details"
                onClick={toggleDetails}
                className="w-8 h-8 rounded-lg border border-border-subtle bg-surface text-text-muted hover:text-text-main hover:bg-background flex items-center justify-center transition-colors lg:hidden"
              >
                <span className="material-symbols-outlined text-[18px]">
                  info
                </span>
              </button>
              <button
                type="button"
                aria-label="Team information"
                onClick={toggleDetails}
                className="hidden lg:flex w-8 h-8 rounded-lg border border-border-subtle bg-surface text-text-muted hover:text-text-main hover:bg-background items-center justify-center transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">
                  info
                </span>
              </button>
            </div>
          </header>

          <div
            id="messageFeed"
            ref={feedRef}
            className="flex-1 overflow-y-auto thin-scroll px-4 lg:px-6 py-5 flex flex-col gap-5"
          >
            <div className="flex justify-center">
              <span className="px-3 py-1 rounded-full bg-surface border border-border-subtle text-[11px] font-medium text-text-muted shadow-sm">
                Today • Sprint 4 Check-in
              </span>
            </div>

            {allMessages.map((m, index) => {
              const visible = !msgQuery || searchableText(m).includes(msgQuery);
              const showNewDivider = m.id === "m4";
              const messageNode = !visible ? null : m.kind === "received" ? (
                <div
                  key={m.id}
                  className="chat-msg flex items-start gap-3 max-w-2xl"
                >
                  <img
                    src={m.avatar}
                    alt={m.author}
                    className="w-8 h-8 rounded-full object-cover shrink-0 mt-1 border border-border-subtle"
                  />
                  <div className="flex flex-col gap-1.5 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[13px] font-semibold text-text-main">
                        {m.author}
                      </span>
                      {m.role && (
                        <span className={m.roleClass}>{m.role}</span>
                      )}
                      <span className="text-[11px] text-text-muted tabular-nums">
                        {m.time}
                      </span>
                    </div>
                    <div className="bg-surface border border-border-subtle rounded-2xl rounded-tl-sm p-3.5 shadow-sm flex flex-col gap-3">
                      <p className="text-[13px] leading-relaxed text-text-main text-pretty">
                        {m.text}
                      </p>
                      {m.attachment && (
                        <div className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-background border border-border-subtle">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-9 h-9 rounded-lg bg-red-50 border border-red-100 text-red-600 flex items-center justify-center shrink-0">
                              <span className="material-symbols-outlined text-[20px]">
                                picture_as_pdf
                              </span>
                            </div>
                            <div className="min-w-0">
                              <p className="text-[12px] font-semibold text-text-main truncate">
                                {m.attachment.name}
                              </p>
                              <p className="text-[11px] text-text-muted tabular-nums">
                                {m.attachment.meta}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-border-subtle hover:border-primary/40 hover:text-primary text-[12px] font-medium text-text-main shrink-0 transition-colors"
                          >
                            <span className="material-symbols-outlined text-[15px]">
                              download
                            </span>
                            <span>Open</span>
                          </button>
                        </div>
                      )}
                      {m.image && (
                        <div className="rounded-xl border border-border-subtle overflow-hidden bg-background">
                          <img
                            src="/images/precision-recall.png"
                            alt="Precision-Recall Curve and ML Model Performance Metrics"
                            className="w-full max-h-64 object-cover bg-surface"
                          />
                          <div className="px-3 py-2 bg-surface border-t border-border-subtle flex items-center justify-between text-[11px] text-text-muted">
                            <span className="font-medium text-text-main truncate">
                              {m.image.file}
                            </span>
                            <span className="tabular-nums shrink-0">
                              {m.image.meta}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={() => startReply(m.author)}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-text-muted hover:text-primary transition-colors"
                      >
                        <span className="material-symbols-outlined text-[14px]">
                          reply
                        </span>
                        <span>Reply</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  key={m.id}
                  className="chat-msg flex items-start justify-end gap-3 self-end max-w-2xl w-full"
                >
                  <div className="flex flex-col items-end gap-1.5 min-w-0 max-w-xl w-full">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-text-muted tabular-nums">
                        {m.time}
                      </span>
                      <span className="text-[13px] font-semibold text-text-main">
                        {m.author}
                      </span>
                    </div>
                    <div className="bg-primary text-surface rounded-2xl rounded-tr-sm p-3.5 shadow-sm w-full flex flex-col gap-3">
                      {m.quote && (
                        <div className="px-3 py-2 rounded-lg bg-white/10 border-l-2 border-secondary text-[12px]">
                          <p className="font-semibold text-secondary">
                            Replying to {m.quote.name}
                          </p>
                          <p className="text-white/80 truncate">
                            {m.quote.text}
                          </p>
                        </div>
                      )}
                      <p className="text-[13px] leading-relaxed text-white">
                        {m.code ? (
                          <>
                            Just pushed the endpoint to{" "}
                            <code className="px-1.5 py-0.5 rounded bg-white/15 font-mono text-[12px]">
                              /feat/career-api
                            </code>
                            . Here is the FastAPI response model:
                          </>
                        ) : (
                          m.text
                        )}
                      </p>
                      {m.code && (
                        <div className="rounded-xl bg-code-bg border border-white/10 p-3 overflow-x-auto">
                          <pre className="font-mono text-[11.5px] leading-relaxed text-slate-200">
                            <code>
                              <span className="text-sky-300">@router.post</span>
                              <span>(</span>
                              <span className="text-emerald-300">
                                &quot;/api/v1/recommendations&quot;
                              </span>
                              <span>
                                , response_model=List[CareerMatch]){"\n"}
                              </span>
                              <span className="text-indigo-300">async def</span>{" "}
                              <span className="text-amber-200">
                                match_careers
                              </span>
                              <span>(profile: StudentTranscriptIn):{"\n"}</span>
                              <span>
                                {"    "}embeddings ={" "}
                              </span>
                              <span className="text-indigo-300">await</span>
                              <span>
                                {" "}
                                encoder.embed_courses(profile.completed_courses)
                                {"\n"}
                              </span>
                              <span>{"    "}</span>
                              <span className="text-indigo-300">return</span>
                              <span>
                                {" "}
                                ranker.top_k(embeddings, k=
                              </span>
                              <span className="text-amber-300">5</span>
                              <span>)</span>
                            </code>
                          </pre>
                        </div>
                      )}
                    </div>
                  </div>
                  <img
                    src={m.avatar}
                    alt="Alex Rivera"
                    className="w-8 h-8 rounded-full object-cover shrink-0 mt-1 border border-border-subtle"
                  />
                </div>
              );

              return (
                <div key={m.id + "-wrap"} className="contents">
                  {messageNode}
                  {showNewDivider && (
                    <div className="flex items-center gap-3 my-1">
                      <div className="flex-1 h-px bg-primary/25"></div>
                      <span className="px-3 py-0.5 rounded-full bg-primary text-surface text-[11px] font-semibold tracking-wide">
                        New Messages
                      </span>
                      <div className="flex-1 h-px bg-primary/25"></div>
                    </div>
                  )}
                  {index === allMessages.length - 1 && (
                    <div className="flex items-center gap-2.5 text-[12px] text-text-muted pl-1">
                      <img
                        src="/images/avatars/maya-lin.svg"
                        alt="Maya Lin typing"
                        className="w-5 h-5 rounded-full object-cover border border-border-subtle"
                      />
                      <span className="italic">Maya Lin is typing...</span>
                      <span className="inline-flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-text-muted/60"></span>
                        <span className="w-1.5 h-1.5 rounded-full bg-text-muted/40"></span>
                        <span className="w-1.5 h-1.5 rounded-full bg-text-muted/25"></span>
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="bg-surface border-t border-border-subtle px-4 lg:px-5 py-3">
            <div className="flex items-center gap-2 flex-wrap mb-2.5">
              {[
                ["attach_file", "File", ".pdf,.doc,.docx,.txt"],
                ["image", "Image", "image/*"],
                ["description", "Document", ".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt"],
              ].map(([icon, label, accept]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => chooseFile(accept)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-border-subtle bg-background hover:bg-secondary-soft hover:border-primary/30 hover:text-primary text-[12px] font-medium text-text-muted transition-colors"
                >
                  <span className="material-symbols-outlined text-[15px]">
                    {icon}
                  </span>
                  <span>{label}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => setInput((v) => v + "😊")}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-border-subtle bg-background hover:bg-secondary-soft hover:border-primary/30 hover:text-primary text-[12px] font-medium text-text-muted transition-colors"
              >
                <span className="material-symbols-outlined text-[15px]">
                  sentiment_satisfied
                </span>
                <span>Emoji</span>
              </button>
              <input
                key={filePickerKey}
                ref={fileInputRef}
                type="file"
                accept={fileAccept}
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setInput((v) =>
                      (v ? v + " " : "") + "📎 " + file.name
                    );
                  }
                  e.target.value = "";
                }}
              />
            </div>

            {replyTo && (
              <div className="flex items-center justify-between mb-2 px-3 py-2 rounded-lg bg-secondary-soft border-l-2 border-primary text-[12px]">
                <span className="text-text-main">
                  Replying to{" "}
                  <span className="font-semibold text-primary">{replyTo}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setReplyTo(null)}
                  aria-label="Cancel reply"
                  className="text-text-muted hover:text-text-main"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    close
                  </span>
                </button>
              </div>
            )}

            <form
              id="messageForm"
              onSubmit={submitMessage}
              className="flex items-center gap-2.5"
            >
              <input
                id="messageInput"
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Write a message to ${active.name}...`}
                aria-label="Message input"
                className="flex-1 px-3.5 py-2.5 text-[13px] bg-background border border-border-subtle rounded-xl text-text-main placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-surface text-[13px] font-semibold shadow-sm shrink-0 transition-colors"
              >
                <span className="material-symbols-outlined text-[17px]">
                  send
                </span>
                <span>Send</span>
              </button>
            </form>
          </div>
        </main>

        <aside
          id="teamDetailsSidebar"
          className={
            "flex-col bg-surface border-l border-border-subtle min-h-[1024px] z-30 " +
            (drawer === "details"
              ? "fixed inset-y-0 right-0 w-80 shadow-xl flex"
              : "hidden lg:flex")
          }
        >
          <div className="p-4 flex flex-col gap-5">
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
                  Team Details
                </span>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-background border border-border-subtle text-[11px] font-medium text-text-muted">
                    Auto-Synced
                  </span>
                  <button
                    id="closeDetailsBtn"
                    type="button"
                    aria-label="Close team details"
                    onClick={() => setDrawer(null)}
                    className="lg:hidden w-7 h-7 rounded-lg border border-border-subtle flex items-center justify-center text-text-muted hover:text-text-main"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      close
                    </span>
                  </button>
                </div>
              </div>
              <h3
                id="detailsTeamName"
                className="font-headline text-[17px] font-bold text-text-main leading-snug"
              >
                {active.name}
              </h3>
              <p className="text-[12.5px] leading-relaxed text-text-muted text-pretty">
                NLP-powered career path and internship recommendation engine
                using student course transcripts and alumni placement data.
              </p>
              <button
                type="button"
                onClick={() => setDrawer("details")}
                className="mt-1 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-surface text-[13px] font-semibold shadow-sm transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">
                  groups
                </span>
                <span>View Team Details</span>
              </button>
            </div>

            <hr className="border-border-subtle" />

            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-[12px] font-bold text-text-main">
                  Faculty Mentor
                </h4>
                <span className="px-2 py-0.5 rounded-full bg-secondary-soft text-primary text-[10px] font-semibold">
                  Faculty
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-background border border-border-subtle flex items-center gap-3">
                <div className="relative shrink-0">
                  <img
                    src="/images/avatars/elena-chen.svg"
                    alt="Dr. Elena Chen"
                    className="w-9 h-9 rounded-full object-cover border border-border-subtle"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-success ring-2 ring-background"></span>
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-text-main truncate">
                    Dr. Elena Chen
                  </p>
                  <p className="text-[11.5px] text-text-muted truncate">
                    Dept. of Computer Science &amp; AI
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-[12px] font-bold text-text-main">
                  Team Members (4)
                </h4>
                <button
                  type="button"
                  className="text-[11.5px] font-semibold text-primary hover:underline"
                >
                  Manage
                </button>
              </div>
              <div className="flex flex-col gap-2">
                <div className="p-2.5 rounded-xl bg-surface border border-border-subtle flex items-center gap-3">
                  <div className="relative shrink-0">
                    <img
                      src="/images/avatars/maya-lin.svg"
                      alt="Maya Lin"
                      className="w-9 h-9 rounded-full object-cover border border-border-subtle"
                    />
                    <span
                      className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-success ring-2 ring-surface"
                      title="Online"
                    ></span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <p className="text-[13px] font-semibold text-text-main truncate">
                        Maya Lin
                      </p>
                      <span className="px-1.5 py-0.5 rounded bg-secondary text-primary text-[10px] font-semibold shrink-0">
                        Leader
                      </span>
                    </div>
                    <p className="text-[11.5px] text-text-muted truncate">
                      NLP • System Design
                    </p>
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-surface border border-border-subtle flex items-center gap-3">
                  <div className="relative shrink-0">
                    <img
                      src="/images/avatars/alex-rivera.svg"
                      alt="Alex Rivera"
                      className="w-9 h-9 rounded-full object-cover border border-border-subtle"
                    />
                    <span
                      className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-success ring-2 ring-surface"
                      title="Online"
                    ></span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold text-text-main truncate">
                      Alex Rivera (You)
                    </p>
                    <p className="text-[11.5px] text-text-muted truncate">
                      FastAPI • PostgreSQL
                    </p>
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-surface border border-border-subtle flex items-center gap-3">
                  <div className="relative shrink-0">
                    <img
                      src="/images/avatars/priya-nair.svg"
                      alt="Priya Nair"
                      className="w-9 h-9 rounded-full object-cover border border-border-subtle"
                    />
                    <span
                      className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-success ring-2 ring-surface"
                      title="Online"
                    ></span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold text-text-main truncate">
                      Priya Nair
                    </p>
                    <p className="text-[11.5px] text-text-muted truncate">
                      PyTorch • ML Embeddings
                    </p>
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-surface border border-border-subtle flex items-center gap-3">
                  <div className="relative shrink-0">
                    <img
                      src="/images/avatars/jordan-kim.svg"
                      alt="Jordan Kim"
                      className="w-9 h-9 rounded-full object-cover border border-border-subtle"
                    />
                    <span
                      className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-slate-300 ring-2 ring-surface"
                      title="Offline"
                    ></span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold text-text-main truncate">
                      Jordan Kim
                    </p>
                    <p className="text-[11.5px] text-text-muted truncate">
                      React • UI/UX Design
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-[12px] font-bold text-text-main">
                  Shared Files
                </h4>
                <span className="text-[11px] font-medium text-text-muted tabular-nums">
                  3 files
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  className="w-full text-left p-2.5 rounded-xl bg-background hover:bg-secondary-soft/50 border border-border-subtle flex items-center gap-2.5 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[18px]">
                      picture_as_pdf
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-semibold text-text-main truncate">
                      Capstone_Midterm_Evaluation.pdf
                    </p>
                    <p className="text-[11px] text-text-muted tabular-nums">
                      2.4 MB • Dr. Chen
                    </p>
                  </div>
                </button>
                <button
                  type="button"
                  className="w-full text-left p-2.5 rounded-xl bg-background hover:bg-secondary-soft/50 border border-border-subtle flex items-center gap-2.5 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-secondary text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[18px]">
                      image
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-semibold text-text-main truncate">
                      precision_recall_v2.jpg
                    </p>
                    <p className="text-[11px] text-text-muted tabular-nums">
                      486 KB • Priya
                    </p>
                  </div>
                </button>
                <button
                  type="button"
                  className="w-full text-left p-2.5 rounded-xl bg-background hover:bg-secondary-soft/50 border border-border-subtle flex items-center gap-2.5 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-slate-100 text-text-muted flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[18px]">
                      code
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-semibold text-text-main truncate">
                      career_embeddings_schema.sql
                    </p>
                    <p className="text-[11px] text-text-muted tabular-nums">
                      12 KB • Alex
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {drawer && (
        <div
          id="drawerBackdrop"
          onClick={() => setDrawer(null)}
          className="fixed inset-0 bg-slate-900/30 z-20 lg:hidden"
        ></div>
      )}

      <MainNav active="chat" />
    </div>
  );
}
