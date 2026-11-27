import React, {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Download,
  Gift,
  Heart,
  Home,
  LayoutGrid,
  Layers,
  List,
  MapPin,
  MessageCircle,
  MoreHorizontal,
  PanelLeftClose,
  Phone,
  Search,
  Send,
  Settings2,
  Shirt,
  Ruler,
  Footprints,
  PersonStanding,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  TrendingUp,
  UserRound,
  Users,
  X,
  Cake,
  Globe,
  CheckCircle2,
  ArrowLeft,
  Eye,
  FileText,
  Clock,
  Mail,
  Copy,
  ContactRound,
  CalendarHeart,
  NotebookPen,
  House,
  HardHat,
  BellRing,
  Ellipsis,
  CalendarClock,
  PenLine,
  Mic,
  Upload,
  Square,
  RotateCcw,
  Trash2,
  History,
  Play,
  Pause,
  Trophy,
  Camera,
  Plus,
  Images,
  Image as ImageIcon,
  Paperclip,
  Smartphone,
  Briefcase,
  Building2,
  ArrowUp,
  MicOff,
} from "lucide-react";
import { createPortal } from "react-dom";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import {
  asset,
  contractors,
  recipients,
  birthdayText,
  festivalText,
  festivalPreviewText,
  personalText,
  events,
  profileSections,
  gifts,
  redeemed,
  pointsBalance,
  pointsHistory,
  awards,
  attended,
  journey,
  frameRoutes,
} from "./data";
import type { Contractor, Section } from "./data";
import {
  readStored,
  writeStored,
  toggleSelection,
  toggleFiltered,
  calendarDays,
  titleCase,
  createDelivery,
  recipientMessage,
} from "./domain";
import type { MessageContent, MessageDraft, DemoDelivery } from "./domain";
import frames from "./source-frames.json";
import {
  composeMessage,
  GREETINGS,
  LANGUAGES,
  LENGTHS,
  NAME_TOKEN,
  normalizeOptions,
  TONES,
} from "./messages";
import ProfileDetails, {
  LifestyleDetails,
  OthersDetails,
  Rating,
} from "./ProfileDetails";
import "./styles.css";
import "./mobile.css";
import "./reference-theme.css";
import "./profile-details.css";
import "./mobile-navigation.css";
import "./reminders.css";
import "./composer.css";
import "./top-chrome.css";
import "./system.css";
import "./recipients.css";
import "./success.css";
import "./occasion-cards.css";
import "./score-pie.css";
import "./directory-toolbar.css";
import "./profile-completion.css";
import "./search-modal.css";
import "./gifts.css";
import "./profile-edit.css";
import "./account.css";
import "./tejas-chat.css";

// The prototype has one complete profile; directory entries open that demo.
const completeProfilePath = "/contractor/mukesh";
const go = (path: string) => {
  window.location.hash = path;
};
function useRoute() {
  const [hash, setHash] = useState(location.hash.slice(1) || "/overview");
  useEffect(() => {
    const fn = () => setHash(location.hash.slice(1) || "/overview");
    window.addEventListener("hashchange", fn);
    return () => window.removeEventListener("hashchange", fn);
  }, []);
  const [path, query = ""] = hash.split("?");
  return { path, params: new URLSearchParams(query), hash };
}
function useSaved<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => readStored(key, fallback));
  useEffect(() => writeStored(key, value), [key, value]);
  return [value, setValue] as const;
}
const initialDraft: MessageDraft = {
  kind: "birthday",
  text: birthdayText,
  template: 0,
  tone: "Formal",
  length: "Medium",
  language: "English",
  type: "With name",
  personal: {},
};
type RmProfile = {
  name: string;
  role: string;
  zone: string;
  base: string;
  employeeId: string;
  phone: string;
  email: string;
  office: string;
  reportsTo: string;
  territory: string;
  languages: string;
  joined: string;
  photo: string | null;
};
const defaultRm: RmProfile = {
  name: "Natwar Jha",
  role: "Relationship Manager",
  zone: "North Zone",
  base: "Raipur, Chhattisgarh",
  employeeId: "KMD-RM-0417",
  phone: "+91 98271 40417",
  email: "natwar.jha@kamdhenu.in",
  office: "Kamdhenu Regional Office, Shankar Nagar, Raipur 492007",
  reportsTo: "Sanjay Mishra · Zonal Head",
  territory: "Raipur, Durg, Bilaspur, Korba",
  languages: "Hindi, Chhattisgarhi, English",
  joined: "2016-06-01",
  photo: null,
};
const formatJoined = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
};
const yearsSince = (iso: string) => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return Math.max(
    0,
    Math.floor((Date.now() - d.getTime()) / (365.25 * 24 * 3600 * 1000)),
  );
};
type Workspace = {
  rm: RmProfile;
  setRm: React.Dispatch<React.SetStateAction<RmProfile>>;
  draft: MessageDraft;
  setDraft: React.Dispatch<React.SetStateAction<MessageDraft>>;
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
  favorites: string[];
  setFavorites: React.Dispatch<React.SetStateAction<string[]>>;
  delivery: DemoDelivery | null;
  setDelivery: React.Dispatch<React.SetStateAction<DemoDelivery | null>>;
  toast: (message: string) => void;
  birthdayName: string;
  setBirthdayName: React.Dispatch<React.SetStateAction<string>>;
};
const Ctx = createContext<Workspace>(null!);
const useWorkspace = () => useContext(Ctx);
function WhatsAppIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.79h0a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.89 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.31-1.65a11.88 11.88 0 0 0 5.68 1.45h0c6.55 0 11.89-5.34 11.89-11.89a11.8 11.8 0 0 0-3.48-8.41" />
    </svg>
  );
}
function Button({
  children,
  onClick,
  secondary = false,
  quiet = false,
  icon: Icon,
  disabled = false,
  className = "",
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  secondary?: boolean;
  quiet?: boolean;
  icon?: LucideIcon | typeof WhatsAppIcon;
  disabled?: boolean;
  className?: string;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      aria-label={typeof children === "string" ? children : undefined}
      className={`button ${secondary ? "secondary" : ""} ${quiet ? "quiet" : ""} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {Icon && <Icon size={17} />}
      <span>{children}</span>
    </button>
  );
}
function IconButton({
  icon: Icon,
  label,
  onClick,
  className = "",
}: {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      className={`icon-button ${className}`}
      aria-label={label}
      title={label}
      onClick={onClick}
    >
      <Icon size={19} />
    </button>
  );
}
function Avatar({
  index,
  name,
  size = "medium",
}: {
  index?: number | string;
  name: string;
  size?: string;
}) {
  return index !== undefined ? (
    <img
      className={`avatar ${size}`}
      src={asset(index)}
      alt={titleCase(name)}
      loading="lazy"
    />
  ) : (
    <span className={`avatar initials ${size}`} aria-hidden="true">
      {name
        .replace(/[“”]/g, "")
        .split(/\s|&/)
        .filter(Boolean)
        .slice(0, 2)
        .map((s) => s[0])
        .join("")}
    </span>
  );
}
function RmAvatar({ size = "small" }: { size?: string }) {
  const { rm } = useWorkspace();
  return rm.photo ? (
    <img className={`avatar ${size}`} src={rm.photo} alt={rm.name} />
  ) : (
    <Avatar index={0} name={rm.name} size={size} />
  );
}
function ScoreRing({ value }: { value?: number }) {
  const percent = Math.max(0, Math.min(100, value ?? 0));
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="score-ring">
      <svg viewBox="0 0 60 60" aria-hidden="true">
        <circle className="score-ring-track" cx="30" cy="30" r={radius} />
        <circle
          className="score-ring-fill"
          cx="30"
          cy="30"
          r={radius}
          strokeDasharray={circumference}
          style={
            {
              "--ring-length": circumference,
              "--ring-offset": circumference * (1 - percent / 100),
            } as React.CSSProperties
          }
        />
      </svg>
      <strong>{value ?? "–"}%</strong>
    </div>
  );
}
function Tag({
  children,
  green = false,
}: {
  children: ReactNode;
  green?: boolean;
}) {
  return <span className={`tag ${green ? "green" : ""}`}>{children}</span>;
}
function PageTitle({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="page-title">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {description && <p className="description">{description}</p>}
      </div>
      {children && <div className="title-actions">{children}</div>}
    </div>
  );
}
function Panel({
  title,
  meta,
  children,
  className = "",
}: {
  title?: string;
  meta?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`panel ${className}`}>
      {(title || meta) && (
        <div className="panel-heading">
          <h2>{title}</h2>
          {meta}
        </div>
      )}
      {children}
    </section>
  );
}
function SearchResults({
  query,
  onPick,
}: {
  query: string;
  onPick: (id: string) => void;
}) {
  const people = [
    ...contractors,
    ...recipients.filter((r) => !contractors.some((c) => c.id === r.id)),
  ];
  const term = query.trim();
  const matches = people.filter((c) =>
    `${c.name} ${c.place}`.toLowerCase().includes(term.toLowerCase()),
  );
  return (
    <>
      <div className="sm-meta">
        <span>
          {matches.length} {matches.length === 1 ? "contractor" : "contractors"}
        </span>
        <span>{term ? `Matching “${term}”` : "Everyone"}</span>
      </div>
      {matches.length ? (
        <ul className="sm-results">
          {matches.map((c) => (
            <li key={c.id}>
              <button type="button" className="sm-row" onClick={() => onPick(c.id)}>
                <Avatar index={c.image} name={c.name} />
                <span className="sm-text">
                  <strong>{titleCase(c.name)}</strong>
                  <small>
                    <MapPin size={12} aria-hidden="true" />
                    {c.place}
                  </small>
                </span>
                <ChevronRight className="sm-chevron" size={18} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="sm-empty">No one matches “{term}”. Try a name or a town.</p>
      )}
    </>
  );
}
function Modal({
  title,
  children,
  onClose,
  wide = false,
  className = "",
  actions,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
  wide?: boolean;
  className?: string;
  actions?: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = ref.current;
    const trigger = document.activeElement;
    element?.showModal();
    return () => {
      element?.close();
      if (trigger instanceof HTMLElement && trigger.isConnected)
        trigger.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={`modal ${wide ? "wide" : ""} ${className}`}
      aria-label={title}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-head">
        <h2>{title}</h2>
        {actions ? (
          <div className="modal-head-actions">
            {actions}
            <IconButton icon={X} label="Close dialog" onClick={onClose} />
          </div>
        ) : (
          <IconButton icon={X} label="Close dialog" onClick={onClose} />
        )}
      </div>
      {children}
    </dialog>
  );
}
function Empty({
  icon: Icon = Search,
  title,
  description,
  children,
}: {
  icon?: LucideIcon;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="empty">
      <span className="empty-icon">
        <Icon size={26} />
      </span>
      <h2>{title}</h2>
      <p>{description}</p>
      {children}
    </div>
  );
}
function SearchInput({
  value,
  setValue,
  placeholder = "Search by name or city",
  label = "Search contractors",
}: {
  value: string;
  setValue: (v: string) => void;
  placeholder?: string;
  label?: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className="search-field" role="search" aria-label={label}>
      <Search className="search-field-icon" size={21} aria-hidden="true" />
      <input
        ref={input}
        aria-label={label}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        type="search"
        enterKeyHint="search"
        autoComplete="off"
        spellCheck={false}
      />
      <button
        type="button"
        className="search-clear"
        aria-label="Clear search"
        hidden={!value}
        onClick={() => {
          setValue("");
          input.current?.focus({ preventScroll: true });
        }}
      >
        <span>
          <X size={13} strokeWidth={2} aria-hidden="true" />
        </span>
      </button>
    </div>
  );
}
function FavoriteButton({ id }: { id: string }) {
  const { favorites, setFavorites } = useWorkspace();
  return (
    <button
      className={`favorite ${favorites.includes(id) ? "is-favorite" : ""}`}
      aria-label={
        favorites.includes(id) ? "Remove from favorites" : "Add to favorites"
      }
      aria-pressed={favorites.includes(id)}
      onClick={(e) => {
        e.stopPropagation();
        setFavorites(toggleSelection(favorites, id));
      }}
    >
      <Star
        size={18}
        fill={favorites.includes(id) ? "currentColor" : "none"}
      />
    </button>
  );
}
const navigation = [
  { path: "/overview", label: "Overview", icon: House },
  { path: "/contractors", label: "Contractors", icon: Users },
  { path: "/reminders", label: "Reminders", icon: CalendarClock },
  { path: "/favorites", label: "Favorites", icon: Star },
];

function App() {
  const route = useRoute();
  const previousPath = useRef<string | null>(null);
  const [rm, setRm] = useSaved<RmProfile>("rm-profile", defaultRm);
  const [draft, setDraft] = useSaved<MessageDraft>("draft", initialDraft);
  const [selected, setSelected] = useSaved<string[]>("selection", [
    "nillu",
    "nagendra",
  ]);
  const [favorites, setFavorites] = useSaved<string[]>("favorites", []);
  const [delivery, setDelivery] = useSaved<DemoDelivery | null>(
    "last-demo-delivery",
    null,
  );
  const [birthdayName, setBirthdayName] = useSaved(
    "birthday-recipient",
    "RAJIV BHAIYA",
  );
  const [toastText, setToastText] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileEdit, setProfileEdit] = useState(false);
  useEffect(() => setProfileEdit(false), [route.path]);
  const [mobileMore, setMobileMore] = useState(false);

  const [query, setQuery] = useState("");
  useEffect(() => writeStored("draft:" + draft.kind, draft), [draft]);
  const toast = (message: string) => setToastText(message);
  useEffect(() => {
    if (!toastText) return;
    const t = setTimeout(() => setToastText(""), 4000);
    return () => clearTimeout(t);
  }, [toastText]);
  useEffect(() => {
    const profileSectionChange =
      previousPath.current === route.path &&
      route.path.startsWith("/contractor/");
    previousPath.current = route.path;
    if (!profileSectionChange) {
      window.scrollTo(0, 0);
      document.getElementById("main")?.focus({ preventScroll: true });
    }
    setMobileMore(false);
    document.title = `${route.path.includes("contractor/") ? "Contractor profile" : ["/compose", "/recipients", "/success"].includes(route.path) ? "Messages" : route.path === "/account" ? "Your profile" : navigation.find((n) => route.path === n.path)?.label || "Design review"} · ContractorBhai`;
  }, [route.hash]);
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);
  const current = route.path.startsWith("/contractor")
    ? "Contractors"
    : route.path === "/compose" ||
        route.path === "/recipients" ||
        route.path === "/success"
      ? "Messages"
      : route.path === "/account"
        ? "Your profile"
        : route.path === "/tejas"
          ? "Ask Tejas"
          : navigation.find((n) => n.path === route.path)?.label ||
          "Design review";
  const messageFlow = ["/compose", "/recipients", "/success"].includes(
    route.path,
  );
  const profileView = route.path.startsWith("/contractor/");
  const secondaryView =
    profileView ||
    messageFlow ||
    ["/account", "/review", "/tejas"].includes(route.path);
  const mobileHeading = profileView
    ? "Contractor profile"
    : route.path === "/compose"
      ? "Create message"
      : route.path === "/recipients"
        ? "Recipients & review"
        : route.path === "/success"
          ? "Message complete"
          : route.path === "/account"
            ? "More"
            : route.path === "/tejas"
              ? "Ask Tejas"
              : "Design review";
  const mobileBack = profileView
    ? "/contractors"
    : route.path === "/recipients"
      ? `/compose?kind=${route.params.get("state") === "birthday" ? "birthday" : draft.kind}`
      : route.path === "/compose"
        ? `/reminders?tab=${route.params.get("kind") === "festival" ? "festivals" : "birthdays"}`
        : route.path === "/success"
          ? "/reminders"
          : "/overview";
  const mobileActive = profileView
    ? "/contractors"
    : messageFlow
      ? "/reminders"
      : route.path;
  const dockRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const dock = dockRef.current;
    if (!dock) return;
    const place = () => {
      const el = dock.querySelector<HTMLElement>("a.active");
      if (!el) {
        dock.style.setProperty("--pill-o", "0");
        return;
      }
      dock.style.setProperty("--pill-x", `${el.offsetLeft}px`);
      dock.style.setProperty("--pill-w", `${el.offsetWidth}px`);
      dock.style.setProperty("--pill-o", "1");
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [mobileActive]);
  return (
    <Ctx.Provider
      value={{
        rm,
        setRm,
        draft,
        setDraft,
        selected,
        setSelected,
        favorites,
        setFavorites,
        delivery,
        setDelivery,
        toast,
        birthdayName,
        setBirthdayName,
      }}
    >
      <a
        className="skip-link"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        Skip to content
      </a>
      <div className={`app-shell ${messageFlow ? "in-flow" : ""}`}>
        <aside className="sidebar">
          <a className="brand" href="#/overview">
            <span>
              Contractor<span className="brand-light">Bhai</span>
              <small>Relationship workspace</small>
            </span>
          </a>
          <div className="workspace-switch">
            <span className="workspace-letter">N</span>
            <div>
              <strong>North Zone</strong>
              <span>Regional workspace</span>
            </div>
            <ChevronDown size={15} />
          </div>
          <p className="nav-label">Workspace</p>
          <nav aria-label="Main navigation">
            {navigation.map((n) => (
              <a
                key={n.path}
                href={`#${n.path}`}
                className={`nav-item ${route.path === n.path || (n.path === "/contractors" && route.path.startsWith("/contractor/")) ? "active" : ""}`}
                aria-current={route.path === n.path ? "page" : undefined}
              >
                <n.icon size={19} />
                <span>{n.label}</span>
                {n.label === "Reminders" && (
                  <span className="nav-count">4</span>
                )}
                {n.label === "Favorites" && favorites.length > 0 && (
                  <span className="nav-count">{favorites.length}</span>
                )}
              </a>
            ))}
          </nav>
          <div className="sidebar-bottom">
            <a
              className={`account ${route.path === "/account" ? "active" : ""}`}
              href="#/account"
            >
              <RmAvatar />
              <div>
                <strong>{rm.name.split(" ")[0]}</strong>
                <small>{rm.role}</small>
              </div>
              <ChevronDown size={16} />
            </a>
          </div>
        </aside>
        <div className="main-shell">
          <header className={`topbar ${secondaryView ? "detail-topbar" : ""}`}>
            <div className="breadcrumb">
              <span>Workspace</span>
              <ChevronRight size={14} />
              <strong>{current}</strong>
            </div>
            {secondaryView ? (
              <div className="mobile-context">
                <a
                  className="mobile-back"
                  href={`#${mobileBack}`}
                  aria-label={`Back to ${profileView ? "contractors" : route.path === "/recipients" ? "message editor" : messageFlow ? "reminders" : "home"}`}
                >
                  <ArrowLeft size={22} />
                </a>
                <strong>{mobileHeading}</strong>
              </div>
            ) : (
              <a className="mobile-brand" href="#/overview">
                <span>
                  ContractorBhai<small>Raipur, Chhattisgarh</small>
                </span>
              </a>
            )}
            <div className="topbar-actions">
              <button
                className="global-search"
                aria-label="Search workspace"
                onClick={() => setSearchOpen(true)}
              >
                <Search size={20} aria-hidden="true" />
                <span>Search workspace</span>
                <kbd>⌘ K</kbd>
              </button>
              {profileView ? (
                <IconButton
                  icon={PenLine}
                  label="Edit profile"
                  onClick={() => setProfileEdit(true)}
                />
              ) : (
                <IconButton
                  icon={BellRing}
                  label="Open reminders"
                  onClick={() => go("/reminders")}
                />
              )}
              {window.self === window.top && (
                <a
                  className="icon-button mobile-view-link"
                  href="/mobile.html"
                  aria-label="Open mobile view"
                  title="Mobile view"
                >
                  <Smartphone size={18} aria-hidden="true" />
                </a>
              )}
              <a className="top-avatar" href="#/account">
                <RmAvatar />
              </a>
            </div>
          </header>
          <main
            id="main"
            className={`main-content ${route.path === "/review" ? "review-content" : ""} ${route.path === "/overview" ? "mobile-overview" : ""} ${secondaryView ? "detail-content" : ""}`}
            tabIndex={-1}
          >
            {route.path === "/overview" ? (
              <Overview />
            ) : route.path === "/contractors" ? (
              <Directory />
            ) : route.path === "/favorites" ? (
              <Directory favoritesOnly />
            ) : route.path.startsWith("/contractor/") ? (
              <ContractorProfile
                id={route.path.split("/")[2]}
                tab={route.params.get("tab") || "overview"}
                editOpen={profileEdit}
                onEditClose={() => setProfileEdit(false)}
              />
            ) : route.path === "/reminders" ? (
              <Reminders
                key={route.params.get("tab") || "birthdays"}
                initialTab={route.params.get("tab") || "birthdays"}
              />
            ) : route.path === "/compose" ? (
              <Composer
                source={route.params.get("source") === "1"}
                kind={
                  route.params.get("kind") === "festival"
                    ? "festival"
                    : "birthday"
                }
              />
            ) : route.path === "/recipients" ? (
              <Recipients preset={route.params.get("state") || ""} />
            ) : route.path === "/success" ? (
              <Success
                kind={
                  route.params.get("kind") === "festival"
                    ? "festival"
                    : "birthday"
                }
                sourceCount={route.params.get("reference")}
              />
            ) : route.path === "/tejas" ? (
              <TejasChat />
            ) : route.path === "/account" ? (
              <Account />
            ) : route.path === "/review" ? (
              <Review />
            ) : (
              <Empty
                title="Page not found"
                description="Return to your contractor workspace."
              >
                <Button onClick={() => go("/overview")}>Open overview</Button>
              </Empty>
            )}
          </main>
          <footer className="workspace-footer">
            <span>ContractorBhai</span>
            <span>Connected through every milestone</span>
          </footer>
        </div>
        <nav className="bottom-nav" aria-label="Mobile navigation">
          <div className="bottom-nav-primary" ref={dockRef}>
            <span className="bottom-nav-pill" aria-hidden="true" />
            {[...navigation.slice(0, 3), navigation[3]].map((n) => (
              <a
                key={n.path}
                href={`#${n.path}`}
                className={mobileActive === n.path ? "active" : ""}
                aria-current={mobileActive === n.path ? "page" : undefined}
              >
                <span className="nav-symbol" aria-hidden="true">
                  <n.icon size={17} />
                </span>
                <span>{n.label === "Overview" ? "Home" : n.label}</span>
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setMobileMore(true)}
            className={
              "bottom-nav-more " +
              (["/account", "/review"].includes(route.path) ||
              mobileMore
                ? "active"
                : "")
            }
            aria-expanded={mobileMore}
            aria-haspopup="dialog"
          >
            <span className="nav-symbol" aria-hidden="true">
              <Ellipsis size={17} />
            </span>
            <span>More</span>
          </button>
        </nav>
        {toastText && (
          <div role="status" className="toast">
            <CheckCircle2 size={18} />
            {toastText}
            <button
              aria-label="Dismiss notification"
              onClick={() => setToastText("")}
            >
              <X size={16} />
            </button>
          </div>
        )}
        {searchOpen && (
          <Modal
            title="Search workspace"
            className="search-modal"
            onClose={() => {
              setSearchOpen(false);
              setQuery("");
            }}
          >
            <div className="modal-body sm-body">
              <SearchInput value={query} setValue={setQuery} />
              <SearchResults
                query={query}
                onPick={(id) => {
                  go(`/contractor/${id}`);
                  setSearchOpen(false);
                  setQuery("");
                }}
              />
            </div>
          </Modal>
        )}
        {mobileMore && (
          <Modal title="Your workspace" onClose={() => setMobileMore(false)}>
            <div className="modal-body workspace">
              <div className="workspace-profile">
                <Avatar index={0} name="Natwar Jha" size="large" />
                <div>
                  <strong>Natwar Jha</strong>
                  <span>Regional Manager · North Zone</span>
                </div>
              </div>
              <dl className="workspace-stats">
                <div>
                  <dt>Contractors</dt>
                  <dd>{contractors.length}</dd>
                </div>
                <div>
                  <dt>Req. Target</dt>
                  <dd>15L+</dd>
                </div>
                <div>
                  <dt>Pending</dt>
                  <dd>2</dd>
                </div>
              </dl>
              <nav className="workspace-nav" aria-label="Workspace">
                {(
                  [
                    {
                      label: "Contractors",
                      note: "Browse your network",
                      icon: Users,
                      path: "/contractors",
                    },
                    {
                      label: "Reminders",
                      note: "Birthdays and festivals",
                      icon: CalendarClock,
                      path: "/reminders",
                    },
                    {
                      label: "Ask Tejas",
                      note: "Quick answers about your accounts",
                      icon: MessageCircle,
                      path: "/tejas",
                    },
                    {
                      label: "Profile",
                      note: "Your details and sign-in",
                      icon: UserRound,
                      path: "/account",
                    },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.path}
                    type="button"
                    className={item.path === "/tejas" ? "is-accent" : ""}
                    onClick={() => {
                      setMobileMore(false);
                      go(item.path);
                    }}
                  >
                    <span className="workspace-nav-icon">
                      <item.icon size={18} />
                    </span>
                    <span className="workspace-nav-text">
                      <strong>{item.label}</strong>
                      <small>{item.note}</small>
                    </span>
                    <ChevronRight size={18} />
                  </button>
                ))}
              </nav>
            </div>
          </Modal>
        )}
      </div>
    </Ctx.Provider>
  );
}

const meetingPurposes = [
  "Payment follow-up",
  "Site visit",
  "Product review",
  "Order planning",
  "Festival greetings",
  "Price discussion",
];
function meetingPurpose(c: Contractor) {
  if (c.purpose) return c.purpose;
  const seed = [...c.id].reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  return meetingPurposes[seed % meetingPurposes.length];
}
function ContractorCard({ person: c }: { person: Contractor }) {
  return (
    <article className="contractor-card">
      <div className="contractor-top">
        <button
          className="identity-link"
          onClick={() => go(`/contractor/${c.id}`)}
        >
          <Avatar index={c.image} name={c.name} />
          <span>
            <strong>{titleCase(c.name)}</strong>
            <small>
              <MapPin size={12} />
              {c.place}
            </small>
          </span>
        </button>
        <div className="contractor-top-end">
          <ScoreRing value={c.score} />
        </div>
      </div>
      <div className="contractor-tags">
        <Tag green>{c.grade}</Tag>
        <Tag>{c.tier ?? "Elite"}</Tag>
        <span>{c.regional}</span>
      </div>
      <div className="profile-utilization card-utilization">
        <div className="profile-utilization-label" aria-hidden="true">
          <span>Utilization</span>
          <strong className="profile-utilization-value">
            {c.utilization ?? 84}%
          </strong>
        </div>
        <div className="profile-utilization-meter">
          <div
            className="profile-utilization-track"
            role="progressbar"
            aria-label="Utilization"
            aria-valuenow={c.utilization ?? 84}
            aria-valuetext={`${c.utilization ?? 84}%, ${c.consumed ?? "₹23.7L"} used of ${c.target ?? "₹27.8L"} target`}
          >
            <span style={{ width: `${c.utilization ?? 84}%` }}>
              <img
                src="/bags/image.png"
                alt=""
                className="profile-utilization-bag"
              />
            </span>
          </div>
        </div>
        <div className="profile-utilization-amounts" aria-hidden="true">
          <span>
            <strong>{c.consumed ?? "₹23.7L"}</strong> used
          </span>
          <span>
            <strong>{c.target ?? "₹27.8L"}</strong> target
          </span>
        </div>
      </div>
      <div className="contractor-meta">
        <div>
          <span>Loyalty intent</span>
          <strong>
            {(c.loyalty ?? "").includes("Deep Love") ? (
              <span className="loyalty-highlight">
                <Heart size={13} fill="currentColor" aria-hidden="true" />
                {c.loyalty}
              </span>
            ) : (
              <>{c.loyalty ?? "Love"}
              </>
            )}
          </strong>
        </div>
        <div>
          <span>Output</span>
          <strong>{c.output}</strong>
        </div>
      </div>
      <div className="contractor-footer">
        <div className="contractor-footer-info">
          <span>
            <Clock size={13} />
            Last meeting · {c.meeting}
          </span>
          <p>{meetingPurpose(c)}</p>
        </div>
        <FavoriteButton id={c.id} />
      </div>
      <span className="sr-only">Premium Regional</span>
    </article>
  );
}
function Overview() {
  const { rm } = useWorkspace();
  const [query, setQuery] = useState("");
  const list = contractors
    .slice(0, 4)
    .filter((c) =>
      `${c.name} ${c.place}`.toLowerCase().includes(query.toLowerCase()),
    );
  return (
    <>
      <div className="manager-intro">
        <RmAvatar size="large" />
        <div>
          <strong>{rm.name}</strong>
          <span>
            {rm.role} · {rm.zone}
          </span>
        </div>
      </div>
      <PageTitle
        title="Today in North Zone"
        description="Contractor growth, loyalty, and utilization"
      />
      <section className="mobile-moments" aria-label="Relationship moments">
        <svg
          className="moments-arc"
          viewBox="0 0 360 92"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M-12 84 Q180 -36 372 84"
            stroke="#dfdfdc"
            strokeWidth="7"
            strokeDasharray="1 5"
          />
          <path d="M-12 84 Q180 -36 372 84" stroke="#e07a35" strokeWidth="2" />
          <circle
            cx="33"
            cy="59"
            r="4"
            fill="#e07a35"
            stroke="white"
            strokeWidth="2"
          />
          <circle
            cx="125"
            cy="28"
            r="4"
            fill="#e07a35"
            stroke="white"
            strokeWidth="2"
          />
          <circle
            cx="235"
            cy="28"
            r="4"
            fill="#e07a35"
            stroke="white"
            strokeWidth="2"
          />
          <circle
            cx="327"
            cy="59"
            r="4"
            fill="#e07a35"
            stroke="white"
            strokeWidth="2"
          />
        </svg>
        <strong className="moments-number">
          4<span>relationship moments</span>
        </strong>
        <p>2 birthdays, an anniversary, and a child’s birthday today</p>
        <a className="button moments-action" href="#/reminders">
          <span>View reminders</span>
          <ArrowRight size={16} />
        </a>
      </section>
      <div className="overview-grid">
        <div className="overview-main">
          <div className="stats-row">
            <div className="stat stat--total">
              <span>Total contractors</span>
              <strong>50</strong>
              <small>
                <TrendingUp size={14} />
                +4.2% <span>this month</span>
              </small>
            </div>
            <div className="stat stat--active">
              <span>Active contractors</span>
              <strong>279</strong>
              <small>
                <TrendingUp size={14} />
                +12 <span>this week</span>
              </small>
            </div>
          </div>
          <div className="section-heading">
            <div>
              <h2 className="home-section-title">Your Contractors</h2>
              <p>A closer look at the people you work with</p>
            </div>
          </div>
          <div className="list-tools">
            <SearchInput value={query} setValue={setQuery} />
          </div>
          {list.length ? (
            <div className="contractor-grid">
              {list.map((c) => (
                <ContractorCard key={c.id} person={c} />
              ))}
            </div>
          ) : (
            <Empty
              title="No matching contractors"
              description="Try a different name or location."
            />
          )}
        </div>
        <aside className="overview-rail">
          <section className="calendar-feature">
            <div className="rail-heading">
              <CalendarDays size={19} />
              <span>Relationship moments</span>
            </div>
            <div className="date-display">
              <span>Tuesday</span>
              <strong>
                02 <span>June</span>
              </strong>
              <span>2026</span>
            </div>
            <div className="moments-count">
              <span className="small-avatar-stack">
                <Avatar index={9} name="Rajiv" size="tiny" />
                <Avatar index={2} name="Nillu" size="tiny" />
                <span>+2</span>
              </span>
              <span>
                <strong>4 occasions</strong> to make someone’s day
              </span>
            </div>
            <Button onClick={() => go("/reminders")} icon={ArrowRight}>
              See today’s reminders
            </Button>
          </section>
          <Panel
            title="A little thought goes a long way"
            className="occasion-panel"
          >
            {events.slice(0, 3).map((e, i) => (
              <button
                className="occasion-row"
                key={e.name}
                onClick={() => go("/reminders")}
              >
                <span className={`occasion-icon ${i === 0 ? "rose" : ""}`}>
                  {i === 0 ? <Heart size={17} /> : <Cake size={17} />}
                </span>
                <span>
                  <strong>{titleCase(e.name)}</strong>
                  <small>
                    {e.type} · {e.date}
                  </small>
                </span>
                <ChevronRight size={16} />
              </button>
            ))}
            <button className="text-button" onClick={() => go("/reminders")}>
              View all 4 occasions
              <ArrowRight size={15} />
            </button>
          </Panel>
          <div className="quiet-note">
            <span className="quiet-note-icon">
              <MessageCircle size={22} />
            </span>
            <h3>Make it personal</h3>
            <p>
              Create a thoughtful birthday or festival message, in their
              language.
            </p>
            <button className="text-button" onClick={() => go("/tejas")}>
              Ask Tejas
              <ArrowRight size={15} />
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}
function Directory({ favoritesOnly = false }: { favoritesOnly?: boolean }) {
  const { favorites } = useWorkspace();
  const [query, setQuery] = useState("");
  const [view, setView] = useState("grid");
  const list = contractors.filter(
    (c) =>
      (!favoritesOnly || favorites.includes(c.id)) &&
      `${c.name} ${c.place}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <PageTitle
        title={favoritesOnly ? "Favorites" : "Contractors"}
        description={
          favoritesOnly
            ? "Keep the relationships you want close at hand."
            : "Business context and relationship details, together."
        }
      />
      <div className="directory-toolbar">
        <SearchInput value={query} setValue={setQuery} />
        <div className="segmented icon-segment">
          <button
            aria-label="Card view"
            aria-pressed={view === "grid"}
            className={view === "grid" ? "selected" : ""}
            onClick={() => setView("grid")}
          >
            <LayoutGrid size={18} />
          </button>
          <button
            aria-label="List view"
            aria-pressed={view === "list"}
            className={view === "list" ? "selected" : ""}
            onClick={() => setView("list")}
          >
            <List size={18} />
          </button>
        </div>
      </div>
      {list.length ? (
        view === "grid" ? (
          <div className="contractor-grid directory-grid">
            {list.map((c) => (
              <ContractorCard person={c} key={c.id} />
            ))}
          </div>
        ) : (
          <Panel>
            <div className="directory-list">
              {list.map((c) => (
                <div className="directory-person" key={c.id}>
                  <button
                    className="identity-link"
                    onClick={() => go(`/contractor/${c.id}`)}
                  >
                    <Avatar index={c.image} name={c.name} />
                    <span>
                      <strong>{titleCase(c.name)}</strong>
                      <small>{c.place}</small>
                    </span>
                  </button>
                  <Tag green>{c.grade} · Elite</Tag>
                  <span>{c.score}%</span>
                  <FavoriteButton id={c.id} />
                  <IconButton
                    icon={ArrowUpRight}
                    label={`Open ${c.name}`}
                    onClick={() => go(`/contractor/${c.id}`)}
                  />
                </div>
              ))}
            </div>
          </Panel>
        )
      ) : (
        <Empty
          icon={favoritesOnly ? Star : Search}
          title={
            favoritesOnly
              ? "No favorites yet"
              : "No matching contractors"
          }
          description={
            favoritesOnly
              ? "Tap the star on any contractor to save them here."
              : "Try another name or location."
          }
        >
          {favoritesOnly && (
            <Button onClick={() => go("/contractors")}>
              Browse contractors
            </Button>
          )}
        </Empty>
      )}
    </>
  );
}

type FoundField = {
  key: string;
  label: string;
  value: string;
  previous?: string;
  icon: LucideIcon;
};
type EditPhase =
  | "idle"
  | "recording"
  | "working"
  | "review"
  | "uploading"
  | "sent";
type EditAttachment = {
  id: string;
  url: string;
  name: string;
  size: number;
  kind: "image" | "file";
};
type EditSource = {
  kind: "voice" | "text";
  text: string;
  seconds: number;
  attachments: EditAttachment[];
};

const MONTH =
  "(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)";
const DATE = `(\\d{1,2}(?:st|nd|rd|th)?\\s+${MONTH})`;
const sentenceCase = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const fieldRules: {
  key: string;
  label: string;
  icon: LucideIcon;
  pattern: RegExp;
  value: (m: RegExpMatchArray) => string;
}[] = [
  {
    key: "phone",
    label: "Phone",
    icon: Phone,
    pattern: /(?:\+?91[\s-]?)?\b[6-9]\d{4}[\s-]?\d{5}\b/,
    value: (m) => m[0].trim(),
  },
  {
    key: "email",
    label: "Email",
    icon: Mail,
    pattern: /[\w.+-]+@[\w-]+\.[\w.]+/,
    value: (m) => m[0],
  },
  {
    key: "birthday",
    label: "Birthday",
    icon: Cake,
    pattern: new RegExp(`birthday[^.\\n]*?${DATE}`, "i"),
    value: (m) => titleCase(m[1]),
  },
  {
    key: "anniversary",
    label: "Anniversary",
    icon: Heart,
    pattern: new RegExp(`anniversary[^.\\n]*?${DATE}`, "i"),
    value: (m) => titleCase(m[1]),
  },
  {
    key: "event",
    label: "Family event",
    icon: CalendarHeart,
    pattern: new RegExp(
      `((?:\\w+'s\\s+)?(?:wedding|engagement|housewarming|griha pravesh))[^.\\n]*?${DATE}`,
      "i",
    ),
    value: (m) => `${sentenceCase(m[1])} · ${titleCase(m[2])}`,
  },
  {
    key: "site",
    label: "New site",
    icon: MapPin,
    pattern:
      /new site (?:in|at|near) ([a-z][\w ]*?)(?=\s+(?:with|and|for)\b|[,.\n]|$)/i,
    value: (m) => titleCase(m[1].trim()),
  },
  {
    key: "output",
    label: "Output",
    icon: TrendingUp,
    pattern: /(\d+(?:\.\d+)?)\s*(?:lakh|lac|l)\b/i,
    value: (m) => `${m[1]}L`,
  },
  {
    key: "preference",
    label: "Contact preference",
    icon: MessageCircle,
    pattern: /prefers? ([^.\n]+)/i,
    value: (m) => sentenceCase(m[1].trim()),
  },
  {
    key: "hobbies",
    label: "Hobbies",
    icon: Sparkles,
    pattern: /(?:hobbies|enjoys|likes)\s*(?:are|is|:)?\s*([^.\n]+)/i,
    value: (m) => sentenceCase(m[1].trim()),
  },
];

function extractFields(text: string, person: Contractor): FoundField[] {
  const found = new Map<string, FoundField>();
  const previous: Record<string, string | undefined> = {
    output: person.output,
  };
  for (const rule of fieldRules) {
    const match = text.match(rule.pattern);
    if (match)
      found.set(rule.key, {
        key: rule.key,
        label: rule.label,
        icon: rule.icon,
        value: rule.value(match),
        previous: previous[rule.key],
      });
  }
  for (const line of text.split("\n")) {
    const match = line.match(/^\s*([a-z][\w ]{1,22}?)\s*:\s*(.+)$/i);
    if (!match || fieldRules.some((rule) => rule.pattern.test(line))) continue;
    const label = titleCase(match[1]);
    found.set(`custom:${label.toLowerCase()}`, {
      key: `custom:${label.toLowerCase()}`,
      label,
      value: match[2].trim(),
      icon: NotebookPen,
    });
  }
  if (!found.size && text.trim())
    found.set("note", {
      key: "note",
      label: "Note",
      value: sentenceCase(text.trim()),
      icon: NotebookPen,
    });
  return [...found.values()];
}

type SharedField = {
  key: string;
  label: string;
  value: string;
  previous?: string;
};
type HistoryEntry = {
  id: string;
  submittedAt: string;
  source: "voice" | "text";
  status: "pending" | "approved";
  reviewer?: string;
  reviewedAt?: string;
  note?: string;
  duration?: number;
  attachments?: number;
  fields: SharedField[];
};
type HistoryFilter = "all" | "pending" | "approved";

const seedHistory: HistoryEntry[] = [
  {
    id: "seed-pending",
    submittedAt: "24 Nov 2026 · 6:40 pm",
    source: "voice",
    status: "pending",
    note: "Their wedding anniversary is on 18 April. Best to reach him on WhatsApp after 8 pm.",
    duration: 7,
    fields: [
      { key: "anniversary", label: "Anniversary", value: "18 April" },
      {
        key: "preference",
        label: "Contact preference",
        value: "WhatsApp after 8 pm",
      },
    ],
  },
  {
    id: "seed-approved-1",
    submittedAt: "12 Oct 2026 · 11:05 am",
    source: "text",
    status: "approved",
    reviewer: "Priya S.",
    reviewedAt: "13 Oct 2026",
    note: "Phone: 98290 11234\nHobbies: Cricket, old Hindi songs",
    fields: [
      {
        key: "phone",
        label: "Phone",
        value: "98290 11234",
        previous: "98290 55120",
      },
      { key: "hobbies", label: "Hobbies", value: "Cricket, old Hindi songs" },
    ],
  },
  {
    id: "seed-approved-2",
    submittedAt: "2 Sep 2026 · 4:20 pm",
    source: "voice",
    status: "approved",
    reviewer: "Rahul M.",
    reviewedAt: "3 Sep 2026",
    note: "Output is now around 40 lakh. He has also started a new site in Beawar.",
    duration: 6,
    fields: [
      { key: "output", label: "Output", value: "40L", previous: "32L" },
      { key: "site", label: "New site", value: "Beawar" },
    ],
  },
];

const fieldIcon = (key: string): LucideIcon =>
  key === "photos"
    ? ImageIcon
    : key === "files"
      ? Paperclip
      : (fieldRules.find((rule) => rule.key === key)?.icon ?? NotebookPen);

const attachmentFields = (list: EditAttachment[]): FoundField[] => {
  const images = list.filter((a) => a.kind === "image").length;
  const files = list.filter((a) => a.kind === "file");
  return [
    ...(images
      ? [
          {
            key: "photos",
            label: "Photos",
            value: `${images} ${images === 1 ? "photo" : "photos"} attached`,
            icon: ImageIcon,
          },
        ]
      : []),
    ...(files.length
      ? [
          {
            key: "files",
            label: "Files",
            value: files.map((a) => a.name).join(", "),
            icon: Paperclip,
          },
        ]
      : []),
  ];
};

const fileExtension = (name: string) =>
  name.includes(".")
    ? name.split(".").pop()!.slice(0, 4).toUpperCase()
    : "FILE";

const fileTone = (ext: string) =>
  ext === "PDF"
    ? "pdf"
    : /^(DOCX?|TXT|RTF|ODT)$/.test(ext)
      ? "doc"
      : /^(XLSX?|CSV|ODS)$/.test(ext)
        ? "sheet"
        : /^(PPTX?|KEY|ODP)$/.test(ext)
          ? "slides"
          : "other";

const formatBytes = (bytes: number) =>
  bytes < 1024
    ? `${bytes} B`
    : bytes < 1024 * 1024
      ? `${Math.round(bytes / 1024)} KB`
      : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

function ReviewTrack({
  status,
  submittedAt,
  reviewer,
  reviewedAt,
}: {
  status: HistoryEntry["status"];
  submittedAt: string;
  reviewer?: string;
  reviewedAt?: string;
}) {
  const approved = status === "approved";
  return (
    <ol className="pe-track">
      <li className="is-done">
        <span>
          <Check size={12} />
        </span>
        Submitted
        <small>{submittedAt}</small>
      </li>
      <li className={approved ? "is-done" : "is-active"}>
        <span>{approved && <Check size={12} />}</span>
        {approved ? "Approved" : "Admin review"}
        <small>
          {approved
            ? `By ${reviewer ?? "Admin"} · ${reviewedAt ?? ""}`
            : "Usually within a day"}
        </small>
      </li>
      <li className={approved ? "is-done" : ""}>
        <span>{approved && <Check size={12} />}</span>
        Live on profile
        <small>{approved ? "Showing on profile" : "After approval"}</small>
      </li>
    </ol>
  );
}

function AttachmentList({
  items,
  onRemove,
  compact = false,
}: {
  items: EditAttachment[];
  onRemove?: (id: string) => void;
  compact?: boolean;
}) {
  return (
    <ul
      className={`pe-attachments ${compact ? "is-static" : ""}`}
      aria-label="Attachments"
    >
      {items.map((item) => {
        const ext = fileExtension(item.name);
        return (
          <li key={item.id} className={`is-${item.kind}`}>
            {item.kind === "image" ? (
              <img src={item.url} alt={item.name} />
            ) : (
              <div className="pe-file">
                <span className={`pe-file-badge is-${fileTone(ext)}`}>
                  <FileText size={15} />
                  <b>{ext}</b>
                </span>
                <span className="pe-file-text">
                  <strong title={item.name}>{item.name}</strong>
                  <small>{formatBytes(item.size)}</small>
                </span>
              </div>
            )}
            {onRemove && (
              <button
                type="button"
                className="pe-attachment-remove"
                aria-label={`Remove ${item.name}`}
                onClick={() => onRemove(item.id)}
              >
                <X size={12} />
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}

const stampNow = () => {
  const now = new Date();
  const date = now.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const time = now
    .toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
    .toLowerCase();
  return `${date} · ${time}`;
};

const PLAYER_BARS = 36;
const PLAY_EVENT = "pe-voice-play";

function VoicePlayer({ text, seconds }: { text: string; seconds: number }) {
  const total = Math.max(seconds, 1) * 1000;
  const id = useRef(Math.random().toString(36));
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const bars = Array.from({ length: PLAYER_BARS }, (_, i) => {
    const code = text.charCodeAt((i * 7) % Math.max(text.length, 1)) || 60;
    return 0.22 + (((code * (i + 3)) % 97) / 97) * 0.78;
  });
  const progress = elapsed / total;

  const stop = (reset: boolean) => {
    setPlaying(false);
    if (reset) setElapsed(0);
    window.speechSynthesis?.cancel();
  };

  useEffect(() => {
    const onOther = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== id.current) {
        setPlaying(false);
      }
    };
    window.addEventListener(PLAY_EVENT, onOther);
    return () => {
      window.removeEventListener(PLAY_EVENT, onOther);
      window.speechSynthesis?.cancel();
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setElapsed((ms) => {
        if (ms + 100 >= total) {
          stop(true);
          return 0;
        }
        return ms + 100;
      });
    }, 100);
    return () => window.clearInterval(timer);
  }, [playing, total]);

  const toggle = () => {
    if (playing) return stop(false);
    window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: id.current }));
    const synth = window.speechSynthesis;
    if (synth) {
      synth.cancel();
      const words = text.split(/\s+/);
      const from = Math.floor(progress * words.length);
      const utterance = new SpeechSynthesisUtterance(
        words.slice(from).join(" "),
      );
      utterance.lang = "en-IN";
      synth.speak(utterance);
    }
    setPlaying(true);
  };

  return (
    <div className={`pe-player ${playing ? "is-playing" : ""}`}>
      <button
        type="button"
        className="pe-play"
        onClick={toggle}
        aria-label={playing ? "Pause recording" : "Play recording"}
      >
        {playing ? (
          <Pause size={15} fill="currentColor" />
        ) : (
          <Play size={15} fill="currentColor" />
        )}
      </button>
      <div className="pe-player-wave" aria-hidden="true">
        {bars.map((height, i) => (
          <span
            key={i}
            className={i / PLAYER_BARS < progress ? "is-played" : ""}
            style={{ transform: `scaleY(${height})` }}
          />
        ))}
      </div>
      <time>
        {formatClock(
          playing || elapsed ? Math.floor(elapsed / 1000) : Math.max(seconds, 1),
        )}
      </time>
    </div>
  );
}

const WAVE_BARS = 44;
const formatClock = (s: number) =>
  `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

function ProfileEditModal({
  person,
  onClose,
}: {
  person: Contractor;
  onClose: () => void;
}) {
  const { toast } = useWorkspace();
  const first = titleCase(person.name).split(" ")[0];
  const words = `${first}'s new number is 98765 43210. His son's wedding is on 14 February. He has started a new site in Kishangarh with about 45 lakh output. He prefers calls after 7 pm.`.split(
    " ",
  );

  const [phase, setPhase] = useState<EditPhase>("idle");
  const [text, setText] = useState("");
  const [spoken, setSpoken] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [levels, setLevels] = useState<number[]>(() =>
    Array(WAVE_BARS).fill(0.08),
  );
  const [source, setSource] = useState<EditSource>({
    kind: "text",
    text: "",
    seconds: 0,
    attachments: [],
  });
  const [attachments, setAttachments] = useState<EditAttachment[]>([]);
  const [attachOpen, setAttachOpen] = useState(false);
  const attachRef = useRef<HTMLDivElement>(null);
  const cameraInput = useRef<HTMLInputElement>(null);
  const galleryInput = useRef<HTMLInputElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const photoUrls = useRef<string[]>([]);
  const [fields, setFields] = useState<FoundField[]>([]);
  const [workStep, setWorkStep] = useState(0);
  const [editing, setEditing] = useState<string | null>(null);
  const [draftValue, setDraftValue] = useState("");
  const [correction, setCorrection] = useState("");
  const [flash, setFlash] = useState<string[]>([]);
  const [notice, setNotice] = useState("");
  const [view, setView] = useState<"edit" | "history">("edit");
  const [filter, setFilter] = useState<HistoryFilter>("all");
  const [history, setHistory] = useSaved<HistoryEntry[]>(
    `profile-updates:${person.id}`,
    seedHistory,
  );
  const pendingCount = history.filter((e) => e.status === "pending").length;
  const approvedCount = history.length - pendingCount;
  const shownHistory = history.filter(
    (e) => filter === "all" || e.status === filter,
  );
  const speaking = useRef(true);
  speaking.current = spoken < words.length;

  useEffect(
    () => () => photoUrls.current.forEach((url) => URL.revokeObjectURL(url)),
    [],
  );

  useEffect(() => {
    if (!attachOpen) return;
    const onPointer = (e: PointerEvent) => {
      if (!attachRef.current?.contains(e.target as Node)) setAttachOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [attachOpen]);

  const addAttachments = (files: FileList | null, imagesOnly: boolean) => {
    const added: EditAttachment[] = [...(files ?? [])]
      .filter((file) => !imagesOnly || file.type.startsWith("image/"))
      .map((file) => {
        const url = URL.createObjectURL(file);
        photoUrls.current.push(url);
        return {
          id: `${file.name}-${url}`,
          url,
          name: file.name,
          size: file.size,
          kind: file.type.startsWith("image/") ? "image" : "file",
        };
      });
    if (added.length) setAttachments((list) => [...list, ...added]);
    setAttachOpen(false);
  };

  const pickPhoto = (input: React.RefObject<HTMLInputElement | null>) => {
    if (input.current) {
      input.current.value = "";
      input.current.click();
    }
  };

  useEffect(() => {
    if (phase !== "recording") return;
    const wordTimer = window.setInterval(
      () => setSpoken((n) => Math.min(n + 1, words.length)),
      230,
    );
    const clock = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    const wave = window.setInterval(
      () =>
        setLevels((prev) => {
          const pause = Math.random() < 0.12;
          const next =
            speaking.current && !pause
              ? 0.25 + Math.random() * 0.75
              : 0.06 + Math.random() * 0.08;
          return [...prev.slice(1), next];
        }),
      90,
    );
    return () => {
      window.clearInterval(wordTimer);
      window.clearInterval(clock);
      window.clearInterval(wave);
    };
  }, [phase, words.length]);

  useEffect(() => {
    if (phase !== "working") return;
    const timers = [1, 2, 3].map((step) =>
      window.setTimeout(() => setWorkStep(step), step * 950),
    );
    timers.push(window.setTimeout(() => setPhase("review"), 3 * 950 + 650));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [phase]);

  useEffect(() => {
    if (phase !== "uploading") return;
    const timer = window.setTimeout(() => setPhase("sent"), 1900);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const startRecording = () => {
    setSpoken(0);
    setSeconds(0);
    setLevels(Array(WAVE_BARS).fill(0.08));
    setPhase("recording");
  };

  const process = (next: EditSource) => {
    setSource(next);
    setFields([
      ...(next.text ? extractFields(next.text, person) : []),
      ...attachmentFields(next.attachments),
    ]);
    setWorkStep(0);
    setEditing(null);
    setNotice("");
    setPhase("working");
  };

  const finishRecording = () => {
    const heard = words.slice(0, spoken).join(" ");
    if (!heard) return setPhase("idle");
    process({
      kind: "voice",
      text: heard,
      seconds: Math.max(seconds, 1),
      attachments,
    });
  };

  const canSend = Boolean(text.trim() || attachments.length);
  const sendText = () => {
    if (canSend)
      process({ kind: "text", text: text.trim(), seconds: 0, attachments });
  };

  const highlight = (keys: string[], message = "") => {
    setFlash(keys);
    setNotice(message);
    window.setTimeout(() => {
      setFlash([]);
      setNotice("");
    }, 2200);
  };

  const startEdit = (field: FoundField) => {
    setEditing(field.key);
    setDraftValue(field.value);
  };

  const saveEdit = () => {
    if (!editing) return;
    const value = draftValue.trim();
    if (value) {
      setFields((list) =>
        list.map((f) => (f.key === editing ? { ...f, value } : f)),
      );
      highlight([editing]);
    }
    setEditing(null);
  };

  const applyCorrection = () => {
    const input = correction.trim();
    if (!input) return;
    const found = extractFields(input, person).map((f) =>
      f.key === "note" ? { ...f, key: `note-${Date.now()}` } : f,
    );
    setFields((list) => {
      const next = [...list];
      for (const f of found) {
        const i = next.findIndex((item) => item.key === f.key);
        if (i >= 0) next[i] = { ...next[i], value: f.value };
        else next.push(f);
      }
      return next;
    });
    highlight(
      found.map((f) => f.key),
      `Updated ${found.map((f) => f.label).join(", ")}`,
    );
    setCorrection("");
  };

  const upload = () => {
    setHistory((list) => [
      {
        id: `update-${Date.now()}`,
        submittedAt: stampNow(),
        source: source.kind,
        status: "pending",
        note: source.text || undefined,
        duration: source.kind === "voice" ? source.seconds : undefined,
        attachments: source.attachments.length || undefined,
        fields: fields.map(({ key, label, value, previous }) => ({
          key,
          label,
          value,
          previous: previous !== value ? previous : undefined,
        })),
      },
      ...list,
    ]);
    setPhase("uploading");
  };

  const steps = [
    source.kind === "voice"
      ? "Transcribing voice note"
      : source.text
        ? "Reading your note"
        : "Looking at your attachments",
    "Picking out details",
    `Matching with ${first}’s profile`,
  ];

  return (
    <Modal
      title={
        view === "history" ? "Update history" : `Update ${titleCase(person.name)}`
      }
      onClose={onClose}
      className="pe-modal"
      actions={
        <button
          className={`icon-button pe-history-toggle ${view === "history" ? "is-active" : ""}`}
          aria-label={
            view === "history"
              ? "Back to update"
              : `Update history, ${pendingCount} pending`
          }
          title="Update history"
          aria-pressed={view === "history"}
          onClick={() => setView(view === "history" ? "edit" : "history")}
        >
          <History size={18} />
          {pendingCount > 0 && view !== "history" && (
            <span className="pe-history-dot" />
          )}
        </button>
      }
    >
      <div className="pe">
        {view === "history" && (
          <div className="pe-history" key="history">
            <button className="pe-back" onClick={() => setView("edit")}>
              <ChevronLeft size={16} />
              Back to update
            </button>
            <dl className="pe-history-summary">
              <div>
                <dt>Shared</dt>
                <dd>{history.length}</dd>
              </div>
              <div className="is-pending">
                <dt>Pending</dt>
                <dd>{pendingCount}</dd>
              </div>
              <div className="is-approved">
                <dt>Approved</dt>
                <dd>{approvedCount}</dd>
              </div>
            </dl>
            <div className="pe-filter" role="group" aria-label="Filter history">
              {(
                [
                  ["all", "All", history.length],
                  ["pending", "Pending", pendingCount],
                  ["approved", "Approved", approvedCount],
                ] as const
              ).map(([key, label, count]) => (
                <button
                  key={key}
                  aria-pressed={filter === key}
                  className={filter === key ? "is-selected" : ""}
                  onClick={() => setFilter(key)}
                >
                  {label}
                </button>
              ))}
            </div>
            {shownHistory.length ? (
              <ol className="pe-history-list">
                {shownHistory.map((entry, i) => (
                  <li
                    className="pe-entry"
                    key={entry.id}
                    style={{ "--i": i } as React.CSSProperties}
                  >
                    <div className="pe-entry-head">
                      <span className="pe-entry-source">
                        {entry.source === "voice" ? (
                          <Mic size={15} />
                        ) : entry.note ? (
                          <PenLine size={15} />
                        ) : (
                          <Paperclip size={15} />
                        )}
                      </span>
                      <div>
                        <strong>
                          {entry.source === "voice"
                            ? "Voice note"
                            : entry.note
                              ? "Typed note"
                              : "Attachments"}
                          {" · "}
                          {entry.fields.length}{" "}
                          {entry.fields.length === 1 ? "detail" : "details"}
                        </strong>
                        <small>{entry.submittedAt}</small>
                      </div>
                      <span className={`pe-status is-${entry.status}`}>
                        {entry.status === "pending" ? (
                          <Clock size={12} />
                        ) : (
                          <Check size={12} />
                        )}
                        {entry.status === "pending" ? "Pending" : "Approved"}
                      </span>
                    </div>
                    {entry.note &&
                      (entry.source === "voice" ? (
                        <VoicePlayer
                          text={entry.note}
                          seconds={entry.duration ?? 5}
                        />
                      ) : (
                        <blockquote className="pe-entry-note">
                          {entry.note}
                        </blockquote>
                      ))}

                    <ul className="pe-entry-fields">
                      {entry.fields.map((field) => {
                        const Icon = fieldIcon(field.key);
                        return (
                          <li key={field.key}>
                            <Icon size={14} aria-hidden="true" />
                            <span>{field.label}</span>
                            <div>
                              <strong>{field.value}</strong>
                              {field.previous && (
                                <small>
                                  Was <s>{field.previous}</s>
                                </small>
                              )}
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                    <ReviewTrack
                      status={entry.status}
                      submittedAt={entry.submittedAt}
                      reviewer={entry.reviewer}
                      reviewedAt={entry.reviewedAt}
                    />
                  </li>
                ))}
              </ol>
            ) : (
              <p className="pe-empty">Nothing here yet.</p>
            )}
          </div>
        )}

        {view === "edit" && phase === "idle" && (
          <div className="pe-idle" key="idle">
            <div className="pe-mic-zone">
              <button
                className="pe-mic"
                onClick={startRecording}
                aria-label="Start recording a voice note"
              >
                <Mic size={32} />
              </button>
              <strong>Tap to record</strong>
              <span>
                Say what’s new with {first}. We’ll pick out the details for
                you.
              </span>
            </div>
            <div className="pe-divider">
              <span>or type it</span>
            </div>
            {attachments.length > 0 && (
              <AttachmentList
                items={attachments}
                onRemove={(id) =>
                  setAttachments((list) => list.filter((a) => a.id !== id))
                }
              />
            )}
            <form
              className="pe-composer"
              onSubmit={(e) => {
                e.preventDefault();
                sendText();
              }}
            >
              <div
                className={`pe-attach ${attachOpen ? "is-open" : ""}`}
                ref={attachRef}
                onKeyDown={(e) => {
                  if (e.key === "Escape" && attachOpen) {
                    e.preventDefault();
                    e.stopPropagation();
                    setAttachOpen(false);
                  }
                }}
              >
                <div
                  className="pe-attach-menu"
                  role="menu"
                  aria-label="Add media"
                  aria-hidden={!attachOpen}
                >
                  <button
                    type="button"
                    role="menuitem"
                    tabIndex={attachOpen ? 0 : -1}
                    style={{ "--i": 2 } as React.CSSProperties}
                    onClick={() => pickPhoto(cameraInput)}
                  >
                    <span className="pe-attach-icon is-camera">
                      <Camera size={18} />
                    </span>
                    Take photo
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    tabIndex={attachOpen ? 0 : -1}
                    style={{ "--i": 1 } as React.CSSProperties}
                    onClick={() => pickPhoto(galleryInput)}
                  >
                    <span className="pe-attach-icon is-gallery">
                      <Images size={18} />
                    </span>
                    Upload image
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    tabIndex={attachOpen ? 0 : -1}
                    style={{ "--i": 0 } as React.CSSProperties}
                    onClick={() => pickPhoto(fileInput)}
                  >
                    <span className="pe-attach-icon is-file">
                      <Paperclip size={18} />
                    </span>
                    Attach file
                  </button>
                </div>
                <button
                  type="button"
                  className="pe-attach-toggle"
                  aria-label={attachOpen ? "Close media options" : "Add media"}
                  aria-expanded={attachOpen}
                  aria-haspopup="menu"
                  onClick={() => setAttachOpen((open) => !open)}
                >
                  <Plus size={20} />
                </button>
                <input
                  ref={cameraInput}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  hidden
                  onChange={(e) => addAttachments(e.target.files, true)}
                />
                <input
                  ref={galleryInput}
                  type="file"
                  accept="image/*"
                  multiple
                  hidden
                  onChange={(e) => addAttachments(e.target.files, true)}
                />
                <input
                  ref={fileInput}
                  type="file"
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.ppt,.pptx,.txt,image/*"
                  multiple
                  hidden
                  onChange={(e) => addAttachments(e.target.files, false)}
                />
              </div>
              <textarea
                rows={1}
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendText();
                  }
                }}
                placeholder={`What’s new with ${first}?`}
                aria-label="Type an update"
              />
              <button
                type="submit"
                className="pe-send"
                disabled={!canSend}
                aria-label="Send"
              >
                <Send size={17} />
              </button>
            </form>
          </div>
        )}

        {view === "edit" && phase === "recording" && (
          <div className="pe-recording" key="recording">
            <div className="pe-rec-status">
              <i className="pe-rec-dot" />
              Recording
              <time>{formatClock(seconds)}</time>
            </div>
            <div className="pe-mic-zone">
              <button
                className="pe-mic is-recording"
                onClick={finishRecording}
                aria-label="Stop recording"
              >
                <span className="pe-ring" />
                <span className="pe-ring" />
                <Square size={24} fill="currentColor" />
              </button>
            </div>
            <div className="pe-wave" aria-hidden="true">
              {levels.map((level, i) => (
                <span key={i} style={{ transform: `scaleY(${level})` }} />
              ))}
            </div>
            <span className="pe-listening" role="status">
              {speaking.current ? "Listening…" : "Tap the button when you’re done"}
            </span>
            <p className="pe-transcript">
              {spoken ? (
                words.slice(0, spoken).join(" ")
              ) : (
                <em>Start speaking…</em>
              )}
              <i className="pe-caret" />
            </p>
            <div className="pe-actions">
              <Button secondary icon={X} onClick={() => setPhase("idle")}>
                Discard
              </Button>
              <Button icon={Send} disabled={!spoken} onClick={finishRecording}>
                Send
              </Button>
            </div>
          </div>
        )}

        {view === "edit" && phase === "working" && (
          <div className="pe-working" key="working">
            <div className="pe-orb" aria-hidden="true">
              <Sparkles size={26} />
            </div>
            <strong role="status">Working on it…</strong>
            <ol className="pe-steps">
              {steps.map((step, i) => {
                const state =
                  workStep > i ? "is-done" : workStep === i ? "is-active" : "";
                return (
                  <li className={state} key={step}>
                    <span className="pe-step-icon">
                      {workStep > i ? (
                        <Check size={13} />
                      ) : workStep === i ? (
                        <i className="pe-spinner" />
                      ) : null}
                    </span>
                    {step}
                  </li>
                );
              })}
            </ol>
            {workStep >= 2 && fields.length > 0 && (
              <div className="pe-found-preview">
                <span>Found</span>
                <div>
                  {fields.map((field, i) => {
                    const Icon = field.icon;
                    return (
                      <span
                        className="pe-chip"
                        key={field.key}
                        style={{ "--i": i } as React.CSSProperties}
                      >
                        <Icon size={13} />
                        {field.label}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {view === "edit" && phase === "review" && (
          <div className="pe-review" key="review">
            <div className="pe-review-head">
              <span className="pe-found-badge">
                <Sparkles size={14} />
                {fields.length} {fields.length === 1 ? "detail" : "details"}{" "}
                found
              </span>
              <p>Check them before sending to admin. Tap any value to edit.</p>
            </div>
            <figure className="pe-source">
              <figcaption>
                {source.kind === "voice" ? (
                  <>
                    <Mic size={13} /> Your voice note
                  </>
                ) : source.text ? (
                  <>
                    <PenLine size={13} /> Typed note
                  </>
                ) : (
                  <>
                    <Paperclip size={13} /> Attachments
                  </>
                )}
              </figcaption>
              {source.kind === "voice" && (
                <VoicePlayer text={source.text} seconds={source.seconds} />
              )}
              {source.text && <blockquote>“{source.text}”</blockquote>}
              {source.attachments.length > 0 && (
                <AttachmentList items={source.attachments} compact />
              )}
            </figure>
            {fields.length ? (
              <ul className="pe-fields">
                {fields.map((field, i) => {
                  const Icon = field.icon;
                  const changed =
                    field.previous && field.previous !== field.value;
                  return (
                    <li
                      key={field.key}
                      className={flash.includes(field.key) ? "is-flash" : ""}
                      style={{ "--i": i } as React.CSSProperties}
                    >
                      <span className="pe-field-icon">
                        <Icon size={16} />
                      </span>
                      <div className="pe-field-body">
                        <span className="pe-field-label">
                          {field.label}
                          <em className={changed ? "is-changed" : "is-new"}>
                            {changed ? "Changed" : "New"}
                          </em>
                        </span>
                        {editing === field.key ? (
                          <input
                            autoFocus
                            value={draftValue}
                            onChange={(e) => setDraftValue(e.target.value)}
                            onBlur={saveEdit}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") saveEdit();
                              if (e.key === "Escape") {
                                e.stopPropagation();
                                e.preventDefault();
                                setEditing(null);
                              }
                            }}
                            aria-label={`Edit ${field.label}`}
                          />
                        ) : field.key === "photos" || field.key === "files" ? (
                          <span className="pe-field-value">{field.value}</span>
                        ) : (
                          <button
                            className="pe-field-value"
                            onClick={() => startEdit(field)}
                          >
                            {field.value}
                          </button>
                        )}
                        {changed && (
                          <small>
                            Was <s>{field.previous}</s>
                          </small>
                        )}
                      </div>
                      <div className="pe-field-actions">
                        {field.key !== "photos" && field.key !== "files" && (
                          <button
                            aria-label={`Edit ${field.label}`}
                            onClick={() => startEdit(field)}
                          >
                            <PenLine size={15} />
                          </button>
                        )}
                        <button
                          aria-label={`Remove ${field.label}`}
                          onClick={() =>
                            setFields((list) =>
                              list.filter((f) => f.key !== field.key),
                            )
                          }
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="pe-empty">
                No details left. Type one below or start over.
              </p>
            )}
            <div className="pe-dock">
              {notice && (
                <p className="pe-notice" role="status">
                  <Check size={14} />
                  {notice}
                </p>
              )}
              <form
                className="pe-composer is-compact"
                onSubmit={(e) => {
                  e.preventDefault();
                  applyCorrection();
                }}
              >
                <input
                  value={correction}
                  onChange={(e) => setCorrection(e.target.value)}
                  placeholder="Type a correction, e.g. “Phone is 98765 00000”"
                  aria-label="Type a correction"
                />
                <button
                  type="submit"
                  className="pe-send"
                  disabled={!correction.trim()}
                  aria-label="Apply correction"
                >
                  <Send size={16} />
                </button>
              </form>
              <div className="pe-actions">
                <Button
                  secondary
                  icon={RotateCcw}
                  onClick={() => {
                    setText("");
                    setPhase("idle");
                  }}
                >
                  Start over
                </Button>
                <Button
                  icon={Upload}
                  disabled={!fields.length}
                  onClick={upload}
                >
                  Upload for review
                </Button>
              </div>
            </div>
          </div>
        )}

        {view === "edit" && phase === "uploading" && (
          <div className="pe-center" key="uploading">
            <div className="pe-upload-icon" aria-hidden="true">
              <Upload size={26} />
            </div>
            <strong role="status">Sending to admin…</strong>
            <div className="pe-progress">
              <span />
            </div>
            <p>
              {fields.length} {fields.length === 1 ? "detail" : "details"} ·{" "}
              {first}’s profile
            </p>
          </div>
        )}

        {view === "edit" && phase === "sent" && (
          <div className="pe-center" key="sent">
            <div className="pe-success" aria-hidden="true">
              <Check size={30} />
            </div>
            <strong role="status">Sent for admin review</strong>
            <p>
              An admin will check {fields.length}{" "}
              {fields.length === 1 ? "detail" : "details"} before they appear on{" "}
              {first}’s profile.
            </p>
            <ReviewTrack status="pending" submittedAt="Just now" />
            <div className="pe-sent-actions">
              <Button
                secondary
                icon={History}
                onClick={() => {
                  setFilter("all");
                  setView("history");
                }}
              >
                View history
              </Button>
              <Button
                onClick={() => {
                  toast("Update sent to admin for review");
                  onClose();
                }}
              >
                Done
              </Button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
function ContactModal({
  person,
  onClose,
}: {
  person: Contractor;
  onClose: () => void;
}) {
  return (
    <Modal title={`Contact ${titleCase(person.name)}`} onClose={onClose}>
      <div className="modal-body">
        <div className="contact-person">
          <Avatar index={person.image} name={person.name} size="large" />
          <div>
            <h3>{titleCase(person.name)}</h3>
            <p>{person.place}</p>
          </div>
        </div>
        <p>
          No phone number is included in the supplied profile. Connect your
          contact records to enable calling and WhatsApp in the production app.
        </p>
        <Button secondary onClick={onClose}>
          Back to profile
        </Button>
      </div>
    </Modal>
  );
}
function BodyDimensions({ section }: { section: Section }) {
  const icons: LucideIcon[] = [Shirt, Ruler, PersonStanding, Footprints];
  return (
    <Panel title={section.title} className="field-section">
      <div className="body-dimensions-layout">
        <dl className="body-grid">
          {section.fields.slice(0, icons.length).map((f, i) => {
            const Icon = icons[i];
            return (
              <div className="body-tile" key={f.label}>
                <Icon size={22} aria-hidden="true" />
                <dt>{f.label}</dt>
                <dd>{f.value || "Not specified"}</dd>
              </div>
            );
          })}
        </dl>
        <figure className="body-dimensions-illustration">
          <img
            src="/assets/body-dimensions.webp"
            alt="Front-view illustration of human musculature"
            width={551}
            height={960}
            loading="lazy"
          />
        </figure>
      </div>
    </Panel>
  );
}
function FieldSection({
  section: s,
  onViewHealth,
}: {
  section: Section;
  onViewHealth?: () => void;
}) {
  if (s.id === "body") return <BodyDimensions section={s} />;
  if (s.id === "travel")
    return <LifestyleDetails section={s} onViewHealth={onViewHealth} />;
  if (s.id === "others") return <OthersDetails section={s} />;
  if (s.id === "media" || s.id === "quality" || s.id === "others")
    return <ProfileDetails section={s} />;
  return (
    <Panel
      title={s.title}
      meta={s.subtitle && <span className="hint">{s.subtitle}</span>}
      className={
        s.id === "credit" ? "field-section credit-score-card" : "field-section"
      }
    >
      <dl className="field-grid">
        {s.fields.map((f, i) =>
          f.progress !== undefined ? (
            <div key={i} className="field full-field relationship-field">
              <dt>{f.label}</dt>
              <div
                className="relationship-track"
                role="progressbar"
                aria-label={f.label}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={f.progress}
              >
                <span style={{ width: `${f.progress}%` }} />
              </div>
              <div className="relationship-options">
                {f.options?.map((o) => (
                  <span
                    key={o}
                    className={o === f.value ? "is-active" : undefined}
                  >
                    {o}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div
              key={i}
              className={`field ${f.note || f.images ? "full-field" : ""}`}
            >
              <dt>{f.label}</dt>
              <dd
                className={
                  f.serif || s.id === "family" ? "is-serif" : undefined
                }
              >
                {s.id === "assessment" && /^\d+\/\d+$/.test(f.value) ? (
                  <Rating value={f.value} />
                ) : (
                  f.value || (
                    <span className="not-specified">Not specified</span>
                  )
                )}
              </dd>
              {f.note && <p>{f.note}</p>}
              {(f.images || f.image !== undefined) && (
                <div className="field-images">
                  {(f.images || [f.image!]).map((im, i) => (
                    <img
                      key={i}
                      src={asset(im)}
                      alt={`${f.label}${f.value ? " · " + f.value : ""}`}
                      loading="lazy"
                    />
                  ))}
                </div>
              )}
            </div>
          ),
        )}
      </dl>
    </Panel>
  );
}
type ProfileTab = { key: string; label: string };
const profileTabs: ProfileTab[] = [
  { key: "overview", label: "Overview" },
  { key: "personal", label: "Personal" },
  { key: "gifts", label: "Gifts" },
];
const profileTabGroup: Record<string, string> = {
  overview: "overview",
  business: "overview",
  personal: "personal",
  family: "personal",
  gifts: "gifts",
  events: "gifts",
};
function ProfileSectionTabs({
  id,
  tab,
  tabs,
}: {
  id: string;
  tab: string;
  tabs: ProfileTab[];
}) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: false, end: false });

  useLayoutEffect(() => {
    const element = track.current;
    if (!element) return;
    const updateEdges = () =>
      setEdges({
        start: element.scrollLeft > 2,
        end: element.scrollLeft + element.clientWidth < element.scrollWidth - 2,
      });
    const revealSelection = () => {
      const selected = element.querySelector<HTMLElement>(
        '[aria-selected="true"]',
      );
      if (selected) {
        const left = selected.offsetLeft - 8;
        const right = selected.offsetLeft + selected.offsetWidth + 8;
        if (left < element.scrollLeft) element.scrollLeft = Math.max(0, left);
        else if (right > element.scrollLeft + element.clientWidth)
          element.scrollLeft = right - element.clientWidth;
      }
      updateEdges();
    };
    revealSelection();
    const observer = new ResizeObserver(revealSelection);
    observer.observe(element);
    element.addEventListener("scroll", updateEdges, { passive: true });
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", updateEdges);
    };
  }, [tab, id]);

  return (
    <div
      className="profile-section-nav"
      data-overflow-start={edges.start}
      data-overflow-end={edges.end}
    >
      <div
        ref={track}
        className="profile-tabs"
        role="tablist"
        aria-label="Profile sections"
        onKeyDown={(e) => {
          if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key))
            return;
          e.preventDefault();
          const buttons = Array.from(
            e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'),
          );
          const current = buttons.indexOf(
            document.activeElement as HTMLButtonElement,
          );
          const next =
            e.key === "Home"
              ? 0
              : e.key === "End"
                ? tabs.length - 1
                : (current + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) %
                  tabs.length;
          buttons[next].focus({ preventScroll: true });
          go(`/contractor/${id}?tab=${tabs[next].key}`);
        }}
      >
        {tabs.map(({ key, label }) => {
          const selected = key === tab;
          return (
            <button
              type="button"
              role="tab"
              id={`profile-${id}-${key}-tab`}
              aria-controls={`profile-${id}-panel`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              className={selected ? "active" : ""}
              key={key}
              onClick={() => go(`/contractor/${id}?tab=${key}`)}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ContractorProfile({
  id,
  tab,
  editOpen,
  onEditClose,
}: {
  id: string;
  tab: string;
  editOpen: boolean;
  onEditClose: () => void;
}) {
  const { toast } = useWorkspace();
  const found =
    contractors.find((c) => c.id === id) || recipients.find((c) => c.id === id);
  const mukesh = contractors.find((c) => c.id === "mukesh");
  const person =
    found && mukesh && found.id !== "mukesh"
      ? {
          ...mukesh,
          id: found.id,
          name: found.name,
          image: found.image,
          loyalty: found.loyalty ?? mukesh.loyalty,
          score: found.score ?? mukesh.score,
        }
      : found;
  const [contact, setContact] = useState(false);
  const [showAllGifts, setShowAllGifts] = useState(false);
  const renderGiftCard = ([name, points, progress, image]: (typeof gifts)[number]) => {
    const percent = parseInt(progress, 10);
    const total = pointsOf(points);
    const left = Math.round((total * (100 - percent)) / 100);
    const ready = percent >= 100;
    return (
      <article className={`gp-card ${ready ? "is-ready" : ""}`} key={name}>
        <div className="gp-photo">
          <img src={asset(image)} alt="" loading="lazy" />
          {ready && <span className="gp-flag">Ready</span>}
        </div>
        <div className="gp-body">
          <h3>{name}</h3>
          <p className="gp-points">{points}</p>
          <div
            className="gp-meter"
            role="progressbar"
            aria-label={`${name} progress`}
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <span style={{ width: `${Math.min(percent, 100)}%` }} />
          </div>
          <p className="gp-status">
            {ready ? (
              <strong>Ready to redeem</strong>
            ) : (
              <>
                <strong>{percent}%</strong>
                <span>{left.toLocaleString("en-IN")} pts to go</span>
              </>
            )}
          </p>
        </div>
      </article>
    );
  };
  const [pdf, setPdf] = useState(false);
  const utilizationFill = useRef<HTMLSpanElement>(null);
  if (!person)
    return (
      <Empty
        title="Profile unavailable"
        description="This record is not included in the supplied app."
      />
    );
  const profileFields = [
    "grade",
    "score",
    "regional",
    "output",
    "meeting",
    "tier",
    "utilization",
    "consumed",
    "target",
    "loyalty",
  ] as const;
  const profileCompletion = person?.score ?? 75;
  const gaugeArc = "M11.89 72 A44 44 0 1 1 88.11 72";
  const pointsOf = (label: string) => parseInt(label.replace(/\D/g, ""), 10);
  const wishlistPoints = gifts.reduce((sum, g) => sum + pointsOf(g[1]), 0);
  const earnedPoints = pointsHistory
    .filter((e) => e.points > 0)
    .reduce((sum, e) => sum + e.points, 0);
  const redeemedPoints = redeemed.reduce((sum, r) => {
    const match = gifts.find((g) => g[0] === r.name);
    return sum + (match ? pointsOf(match[1]) : 0);
  }, 0);
  const utilization = person.utilization ?? 84;
  const consumed = person.consumed ?? "₹23.7L";
  const target = person.target ?? "₹27.8L";
  const group = profileTabGroup[tab] ?? "overview";
  return (
    <>
      <button className="back-link" onClick={() => go("/contractors")}>
        <ArrowLeft size={16} />
        All contractors
      </button>
      <div className="profile-heading">
        <section className="panel profile-card" aria-label="Contractor summary">
          <div
            className="profile-gauge"
            role="img"
            aria-label={`Profile ${profileCompletion}% complete`}
          >
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <path className="profile-gauge-track" pathLength="100" d={gaugeArc} />
              <path
                className="profile-gauge-fill"
                pathLength="100"
                d={gaugeArc}
                style={
                  {
                    "--gauge-offset": 100 - profileCompletion,
                  } as React.CSSProperties
                }
              />
            </svg>
            <span className="profile-gauge-value">
              <strong>{profileCompletion}</strong>%
            </span>
          </div>
          <Avatar index={person.image} name={person.name} size="profile" />
          <div className="profile-heading-text">
            <h1>{titleCase(person.name)}</h1>
            <p>
              <MapPin size={15} />
              {person.place}
              <span className="divider-dot" />
              {person.regional || "Contractor"}
            </p>
          </div>
          <div
            className="profile-badges"
            role="group"
            aria-label="Profile ratings"
          >
            {person.grade && (
              <span className="tag green profile-grade">{person.grade}</span>
            )}
            <Tag>Elite</Tag>
            <Tag>Highly reliable</Tag>
          </div>
          <div className="profile-at-a-glance">
            <dl className="profile-facts">
              <div className="profile-loyalty">
                <dt>
                  <Heart size={16} aria-hidden="true" fill="currentColor" />{" "}
                  Loyalty intent
                </dt>
                <dd>{person.loyalty ?? "Love"}</dd>
              </div>
              <div>
                <dt>
                  <TrendingUp size={16} aria-hidden="true" /> Output
                </dt>
                <dd>{person.output}</dd>
              </div>
              <div>
                <dt>
                  <MapPin size={16} aria-hidden="true" /> Origin
                </dt>
                <dd>{person.place}</dd>
              </div>
              <div>
                <dt>
                  <Cake size={16} aria-hidden="true" /> Age
                </dt>
                <dd className="profile-age">
                  <b className="profile-age-years">48 yrs</b>{" "}
                  <span aria-hidden="true">·</span>{" "}
                  <time dateTime="1978-01-12">12 Jan 1978</time>
                </dd>
              </div>
            </dl>
            <div className="profile-utilization">
              <div className="profile-utilization-label" aria-hidden="true">
                <span>Utilization</span>
                <strong className="profile-utilization-value">
                  {utilization}%
                </strong>
              </div>
              <div className="profile-utilization-meter">
                <div
                  className="profile-utilization-track"
                  role="progressbar"
                  aria-label="Utilization"
                  aria-valuenow={utilization}
                  aria-valuetext={`${utilization}%, ${consumed} used of ${target} target`}
                >
                  <span
                    ref={utilizationFill}
                    style={{ width: `${utilization}%` }}
                  >
                    <img
                      src="/bags/image.png"
                      alt=""
                      className="profile-utilization-bag"
                    />
                  </span>
                </div>
                <button
                  type="button"
                  className="profile-utilization-replay"
                  aria-label="Replay utilization animation"
                  onClick={() => {
                    const fill = utilizationFill.current;
                    if (!fill || fill.getAnimations().length) return;
                    const easing = getComputedStyle(fill)
                      .getPropertyValue("--ease-out")
                      .trim();
                    fill.animate(
                      [
                        { transform: "scaleX(1)", easing },
                        { transform: "scaleX(0.9)", offset: 0.3, easing },
                        { transform: "scaleX(1)" },
                      ],
                      { duration: 300 },
                    );
                  }}
                />
              </div>
              <div className="profile-utilization-amounts" aria-hidden="true">
                <span>
                  <strong>{consumed}</strong> used
                </span>
                <span>
                  <strong>{target}</strong> target
                </span>
              </div>
            </div>
          </div>
        </section>
        <div className="profile-actions">
          <FavoriteButton id={id} />
          <Button secondary icon={Phone} onClick={() => setContact(true)}>
            Call
          </Button>
          <Button icon={WhatsAppIcon} onClick={() => setContact(true)}>
            WhatsApp
          </Button>
        </div>
      </div>
      <ProfileSectionTabs id={id} tab={group} tabs={profileTabs} />
      <div
        id={`profile-${id}-panel`}
        className="profile-section-panel"
        role="tabpanel"
        aria-labelledby={`profile-${id}-${group}-tab`}
        tabIndex={0}
      >
        <>
          {group === "overview" && (
            <>
              <div className="profile-summary-grid">
                <Panel
                  title="A relationship worth building"
                  className="relationship-card"
                  meta={
                    <span className="tag relationship-stage">
                      <Heart size={13} aria-hidden="true" />
                      Deep Love
                    </span>
                  }
                >
                  <div className="relationship-hero">
                    <strong>
                      8 <span>months together</span>
                    </strong>
                    <div className="loyalty-rating">
                      <span>5</span>
                      <Star size={19} fill="currentColor" />
                      <small>Loyalty Intent</small>
                    </div>
                  </div>
                  <div className="journey">
                    {journey.map((j, i) => (
                      <div
                        className={`journey-stop${j.stage === "Deep Love" ? " is-highlight" : ""}`}
                        key={j.stage}
                      >
                        <span
                          className={`journey-dot ${i === journey.length - 1 ? "current" : ""} ${j.stage === "Deep Love" ? "heart-red" : ""}`}
                        >
                          {j.stage === "Love" || j.stage === "Deep Love" ? (
                            <Heart size={j.stage === "Deep Love" ? 15 : 11} />
                          ) : (
                            <Check size={11} />
                          )}
                        </span>
                        <strong>{j.stage}</strong>
                        <span>{j.date}</span>
                        <small>{j.days} days</small>
                        {j.detail && <p>{j.detail}</p>}
                        {j.by && (
                          <div className="journey-by">
                            {j.by.image === undefined ? (
                              <span
                                className="avatar tiny stock-avatar"
                                aria-hidden="true"
                              >
                                <UserRound size={14} />
                              </span>
                            ) : (
                              <Avatar
                                index={j.by.image}
                                name={j.by.name}
                                size="tiny"
                              />
                            )}
                            <div>
                              <small>{j.by.role}</small>
                              <strong>{j.by.name}</strong>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </Panel>
                <Panel title="Last meeting" meta={<Clock size={17} />}>
                  <div className="meeting-date">
                    <strong>26 May 2026</strong>
                    <Tag>3 days ago</Tag>
                  </div>
                  <p className="field-label">Purpose</p>
                  <ul className="purpose-list">
                    {[
                      "Delight/Relationship PR",
                      "Site Conversion",
                      "Tours Scheme Communication",
                      "Commission/Payment Settlement",
                    ].map((s) => (
                      <li key={s}>
                        <span className="mini-dot" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </Panel>
              </div>
              <div className="profile-summary-grid">
                <Panel title="Business at a glance" className="glance-card">
                  <MiniStats
                    items={[
                      ["Utilization", "84%"],
                      ["GREY consumption", "₹27.8L"],
                      ["Sales with us", "₹23.7L"],
                      ["Output", "20L (8m)"],
                    ]}
                  />
                </Panel>
              </div>
              <FieldSection section={profileSections[0]} />
              <FieldSection section={profileSections[1]} />
            </>
          )}
          {group === "overview" && <Business />}
          {group === "personal" && (
            <>
              <div className="section-intro">
                <h2>Personal details</h2>
                <p>
                  Interests, preferences, and context from the contractor
                  profile
                </p>
              </div>
              {profileSections
                .filter((s) =>
                  ["media", "body", "travel", "others"].includes(s.id),
                )
                .map((s) => (
                  <FieldSection
                    key={s.id}
                    section={s}
                    onViewHealth={() => setPdf(true)}
                  />
                ))}
            </>
          )}
          {group === "gifts" && (
            <>
              <section className="pt-summary" aria-label="Reward points">
                <dl className="pt-top">
                  <div className="pt-top-main">
                    <dt>Total points</dt>
                    <dd>{pointsBalance.toLocaleString("en-IN")}</dd>
                  </div>
                  <div>
                    <dt>Redeemed</dt>
                    <dd>{redeemed.length}</dd>
                  </div>
                  <div>
                    <dt>Wishlist</dt>
                    <dd>{gifts.length}</dd>
                  </div>
                </dl>
                <details className="pt-history">
                  <summary>
                    <span>Points history</span>
                    <span className="pt-toggle" aria-hidden="true">
                      <ChevronDown size={16} />
                    </span>
                  </summary>
                  <div className="pt-cards">
                    <div className="pt-card">
                      <span>Wishlist points</span>
                      <strong>{wishlistPoints.toLocaleString("en-IN")}</strong>
                      <small>{gifts.length} gifts wanted</small>
                    </div>
                    <div className="pt-card">
                      <span>Redeemed points</span>
                      <strong>{redeemedPoints.toLocaleString("en-IN")}</strong>
                      <small>{redeemed.length} gifts received</small>
                    </div>
                  </div>
                  <div className="pt-totals">
                    <span>
                      Earned <strong>+{earnedPoints.toLocaleString("en-IN")}</strong>
                    </span>
                    <span>
                      Spent <strong>−{redeemedPoints.toLocaleString("en-IN")}</strong>
                    </span>
                  </div>
                  <ul className="pt-list">
                    {pointsHistory.map((e) => {
                      const earned = e.points > 0;
                      return (
                        <li key={e.label + e.date}>
                          <span
                            className={`pt-icon ${earned ? "is-earned" : ""}`}
                            aria-hidden="true"
                          >
                            {earned ? (
                              <ArrowDownLeft size={14} />
                            ) : (
                              <Gift size={14} />
                            )}
                          </span>
                          <span className="pt-entry">
                            <strong>
                              {earned ? e.label : `Redeemed · ${e.label}`}
                            </strong>
                            <time>{e.date}</time>
                          </span>
                          <span
                            className={`pt-amount ${earned ? "is-earned" : ""}`}
                          >
                            {earned ? "+" : "−"}
                            {Math.abs(e.points).toLocaleString("en-IN")}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </details>
              </section>
              <header className="gx-head">
                <h2>Gift preferences</h2>
                <p>How close he is to each gift he wants</p>
              </header>
              <div className="gp-grid">
                {gifts.slice(0, 4).map(renderGiftCard)}
              </div>
              {showAllGifts ? (
                <>
                  <div className="gp-grid gp-rest">
                    {gifts.slice(4).map(renderGiftCard)}
                  </div>
                  <div className="gp-less">
                    <button
                      type="button"
                      className="gp-action"
                      aria-expanded="true"
                      onClick={() => setShowAllGifts(false)}
                    >
                      Show fewer
                    </button>
                  </div>
                </>
              ) : (
                <div className="gp-tail">
                  <div className="gp-peek" aria-hidden="true">
                    <div className="gp-grid">
                      {gifts.slice(4, 6).map(renderGiftCard)}
                    </div>
                  </div>
                  <div className="gp-dock">
                    <button
                      type="button"
                      className="gp-action"
                      aria-expanded="false"
                      onClick={() => setShowAllGifts(true)}
                    >
                      View all {gifts.length} gifts
                      <ChevronDown size={16} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
              <header className="gx-head">
                <h2>Redeemed gifts</h2>
                <p>Tap a gift to see the handover photo</p>
              </header>
              <div className="rd-list">
                {redeemed.map((g) => (
                  <details className="rd-item" key={g.name}>
                    <summary>
                      <img
                        className="rd-thumb"
                        src={asset(g.image)}
                        alt=""
                        loading="lazy"
                      />
                      <span className="rd-text">
                        <strong>{g.name}</strong>
                        <time>{g.date}</time>
                      </span>
                      <span className="rd-toggle" aria-hidden="true">
                        <ChevronDown size={18} />
                      </span>
                    </summary>
                    <figure className="rd-photo">
                      <img
                        src={asset(g.photo)}
                        alt={`${g.name} handover`}
                        loading="lazy"
                      />
                      <figcaption>
                        <Camera size={14} aria-hidden="true" />
                        {g.occasion}
                      </figcaption>
                    </figure>
                  </details>
                ))}
              </div>
            </>
          )}
          {group === "personal" && (
            <FieldSection
              section={profileSections.find((s) => s.id === "family")!}
            />
          )}
          {group === "gifts" && (
            <>
              <header className="gx-head">
                <h2>Awards &amp; achievements</h2>
                <p>Recognition he has received on stage</p>
              </header>
              <div className="aw-list">
                {awards.map((a) => (
                  <article className="aw-card" key={a.name}>
                    <div className="aw-photo">
                      <img
                        src={asset(a.photo)}
                        alt={`Receiving the ${a.name} award`}
                        loading="lazy"
                      />
                    </div>
                    <div className="aw-body">
                      <span className="aw-icon" aria-hidden="true">
                        <Trophy size={18} />
                      </span>
                      <div>
                        <h3>{a.name}</h3>
                        <p>
                          {a.date} · {a.event}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <header className="gx-head">
                <h2>Events attended</h2>
                <p>{attended.length} events with Kamdhenu</p>
              </header>
              <div className="ev-row">
                {attended.map((e) => (
                  <article className="ev-card" key={e.name}>
                    <div className="ev-photo">
                      <img src={asset(e.image)} alt="" loading="lazy" />
                      <time className="ev-date">{e.date}</time>
                    </div>
                    <div className="ev-body">
                      <h3>{e.name}</h3>
                      <p className="ev-place">
                        <MapPin size={14} aria-hidden="true" />
                        {e.location}
                      </p>
                      {e.note && <p className="ev-note">{e.note}</p>}
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
          {![
            "overview",
            "business",
            "personal",
            "gifts",
            "family",
            "events",
          ].includes(tab) && (
            <Empty
              title="Choose a profile section"
              description="Use the section tabs above to explore the profile."
            />
          )}
        </>
      </div>
      {contact && (
        <ContactModal person={person} onClose={() => setContact(false)} />
      )}{" "}
      {editOpen && <ProfileEditModal person={person} onClose={onEditClose} />}{" "}
      {pdf && (
        <Modal title="Health document" onClose={() => setPdf(false)} wide>
          <div className="modal-body">
            <img
              className="document-image"
              src={asset(76)}
              alt="Original health document from the supplied Figma file"
            />
            <p className="hint">
              The source includes a document image. No underlying PDF file was
              supplied.
            </p>
            <a
              className="button secondary"
              href={asset(76)}
              download="contractor-health-document.webp"
            >
              <Download size={16} />
              Download original image
            </a>
          </div>
        </Modal>
      )}
    </>
  );
}
function MiniStats({ items }: { items: string[][] }) {
  return (
    <dl className="mini-stats">
      {items.map(([l, v], i) => (
        <div key={i}>
          <dt>{l}</dt>
          <dd
            className={
              /^₹?[\d.,]+\s?[LK%]?(\s?\(\d+m\))?$/.test(v)
                ? "is-figure"
                : v === "Steady Growth"
                  ? "is-serif"
                  : undefined
            }
          >
            {v}
          </dd>
        </div>
      ))}
    </dl>
  );
}
type SalesPoint = { label: string; value: number; target: number };
const salesPeriods: { key: string; points: SalesPoint[]; sample: boolean }[] = [
  {
    key: "Monthly (Quarter)",
    sample: false,
    points: [
      { label: "Feb", value: 2, target: 5 },
      { label: "March", value: 3, target: 4 },
      { label: "April", value: 5, target: 5 },
      { label: "May", value: 2, target: 2 },
    ],
  },
  {
    key: "Monthly (Year)",
    sample: true,
    points: [
      { label: "Jun", value: 1, target: 5 },
      { label: "Jul", value: 2, target: 5 },
      { label: "Aug", value: 2, target: 5 },
      { label: "Sep", value: 3, target: 5 },
      { label: "Oct", value: 3, target: 5 },
      { label: "Nov", value: 4, target: 5 },
      { label: "Dec", value: 4, target: 5 },
      { label: "Jan", value: 3, target: 5 },
      { label: "Feb", value: 2, target: 5 },
      { label: "Mar", value: 3, target: 5 },
      { label: "Apr", value: 5, target: 5 },
      { label: "May", value: 2, target: 5 },
    ],
  },
  {
    key: "Monthly (till date)",
    sample: true,
    points: [
      { label: "Dec", value: 4, target: 5 },
      { label: "Jan", value: 3, target: 5 },
      { label: "Feb", value: 2, target: 5 },
      { label: "Mar", value: 3, target: 5 },
      { label: "Apr", value: 5, target: 5 },
      { label: "May", value: 2, target: 5 },
    ],
  },
  {
    key: "Quarterly (till date)",
    sample: true,
    points: [
      { label: "Q1", value: 6, target: 12 },
      { label: "Q2", value: 9, target: 12 },
      { label: "Q3", value: 10, target: 12 },
    ],
  },
  {
    key: "Quarterly (Year)",
    sample: true,
    points: [
      { label: "Q1", value: 6, target: 12 },
      { label: "Q2", value: 9, target: 12 },
      { label: "Q3", value: 10, target: 12 },
      { label: "Q4", value: 12, target: 12 },
    ],
  },
];
function SalesChart({
  period,
}: {
  period: { key: string; points: SalesPoint[]; sample: boolean };
}) {
  const max = Math.max(...period.points.map((p) => p.target));
  return (
    <>
      <div
        className="sales-bar-chart"
        role="img"
        aria-label={`${period.key} sales in lakhs: ${period.points
          .map((p) => `${p.label} ${p.value} of ${p.target}`)
          .join(", ")}`}
      >
        <div className="sales-bar-axis" aria-hidden="true">
          <span>{max}L</span>
          <span>{max / 2}L</span>
          <span>0</span>
        </div>
        <div className="sales-bar-plot">
          {period.points.map((p, i) => (
            <div className="sales-bar-col" key={p.label + i}>
              <span className="sales-bar-value">{p.value}L</span>
              <div className="sales-bar-track">
                <span
                  className="sales-bar-target"
                  style={{ height: `${(p.target / max) * 100}%` }}
                />
                <span
                  className="sales-bar-fill"
                  style={{
                    height: `${(p.value / max) * 100}%`,
                    animationDelay: `${i * 90}ms`,
                  }}
                />
              </div>
              <span className="sales-bar-label">{p.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="chart-legend">
        <span>
          <i className="legend-fill" />
          Sales with us
        </span>
        <span>
          <i className="legend-target" />
          Target
        </span>
      </div>
      {period.sample && (
        <p className="sales-sample-note">
          Sample values for this period. The source gives chart data only for
          Monthly (Quarter).
        </p>
      )}
    </>
  );
}

function InvestmentChart() {
  const stages: [string, number][] = [
    ["sampling", 0.1],
    ["1st order", 0.4],
    ["love stage", 0.7],
    ["deep love", 1.2],
  ];
  const max = 1.2;
  return (
    <div
      className="sales-bar-chart investment-chart"
      role="img"
      aria-label={`Relationship investment in lakhs: ${stages
        .map(([l, v]) => `${l} ${v}`)
        .join(", ")}`}
    >
      <div className="sales-bar-axis" aria-hidden="true">
        <span>{max}L</span>
        <span>{max / 2}L</span>
        <span>0</span>
      </div>
      <div className="sales-bar-plot">
        {stages.map(([label, value], i) => {
          const deep = label === "deep love";
          return (
            <div
              className={`sales-bar-col${deep ? " is-deep" : ""}`}
              key={label}
            >
              <span className="sales-bar-value">
                {deep && (
                  <Heart size={13} fill="currentColor" aria-hidden="true" />
                )}
                {value}L
              </span>
              <div className="sales-bar-track">
                <span
                  className="sales-bar-fill"
                  style={{
                    height: `${(value / max) * 100}%`,
                    background: deep ? undefined : `var(--investment-${i + 1})`,
                    animationDelay: `${i * 90}ms`,
                  }}
                />
              </div>
              <span className="sales-bar-label">{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Business() {
  const [period, setPeriod] = useState("Monthly (Quarter)");
  return (
    <>
      <div className="profile-summary-grid">
        <Panel
          title="Relationship investment"
          meta={<Tag>CAC expenditure · ₹</Tag>}
        >
          <InvestmentChart />
        </Panel>
        <Panel
          title="ROI - CAC : LTV"
          meta={<span className="hint">8 months · as of today</span>}
        >
          <MiniStats
            items={[
              ["Gross Margins (CM1)", "40"],
              ["CM2", "15"],
            ]}
          />
          <p className="hint panel-note">Relationship journey · 8 months</p>
        </Panel>
      </div>
      <Panel
        title="Sales with us"
        className="sales-card"
        meta={
          <Tag green>
            <span className="serif-text-label">Steady Growth</span>
          </Tag>
        }
      >
        <MiniStats
          items={[
            ["Total Sites Worked", "11"],
            ["Avg. Quarterly (Last 4)", "₹12L"],
            ["Avg. Monthly (Last 6)", "₹4L"],
            ["Active Type", "Steady Growth"],
          ]}
        />
        <div className="period-chips" role="group" aria-label="Sales period">
          {salesPeriods.map((p) => (
            <button
              type="button"
              key={p.key}
              aria-pressed={period === p.key}
              className={period === p.key ? "selected" : ""}
              onClick={() => setPeriod(p.key)}
            >
              {p.key}
            </button>
          ))}
        </div>
        <SalesChart
          key={period}
          period={salesPeriods.find((p) => p.key === period)!}
        />
      </Panel>
      <FieldSection
        section={profileSections.find((s) => s.id === "quality")!}
      />
    </>
  );
}

type OccasionKind = "birthday" | "anniversary" | "child" | "festival";
const kindLabel: Record<OccasionKind, string> = {
  birthday: "Birthday",
  anniversary: "Anniversary",
  child: "Child’s birthday",
  festival: "Festival",
};
const kindIcon: Record<OccasionKind, LucideIcon> = {
  birthday: Cake,
  anniversary: Heart,
  child: Gift,
  festival: Sparkles,
};
function eventKind(e: (typeof events)[number]): OccasionKind {
  if (e.type === "Anniversary") return "anniversary";
  return e.icon === "gift" ? "child" : "birthday";
}
function dayKinds(d: { day: number; month: number; inMonth: boolean }) {
  if (!d.inMonth || d.day !== 2) return [] as OccasionKind[];
  if (d.month === 5)
    return ["anniversary", "birthday", "child"] as OccasionKind[];
  if (d.month === 10) return ["festival"] as OccasionKind[];
  return [] as OccasionKind[];
}
function Calendar({
  month,
  setMonth,
  selected,
  setSelected,
}: {
  month: { year: number; month: number };
  setMonth: (v: { year: number; month: number }) => void;
  selected: number;
  setSelected: (v: number) => void;
}) {
  const days = calendarDays(month.year, month.month);
  const step = (delta: number) => {
    const d = new Date(month.year, month.month + delta, 1);
    setMonth({ year: d.getFullYear(), month: d.getMonth() });
  };
  return (
    <div className="rm-cal">
      <div className="rm-cal-head">
        <h3 aria-live="polite">
          {new Date(month.year, month.month).toLocaleDateString("en-IN", {
            month: "long",
            year: "numeric",
          })}
        </h3>
        <span>
          <IconButton
            icon={ChevronLeft}
            label="Previous month"
            className="rm-cal-nav"
            onClick={() => step(-1)}
          />
          <IconButton
            icon={ChevronRight}
            label="Next month"
            className="rm-cal-nav"
            onClick={() => step(1)}
          />
        </span>
      </div>
      <div className="rm-cal-grid">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
          <span className="rm-weekday" key={d}>
            {d}
          </span>
        ))}
        {days.map((d, i) => {
          const kinds = dayKinds(d);
          const isSelected = d.inMonth && selected === d.day;
          return (
            <button
              key={i}
              type="button"
              aria-label={`${d.day} ${new Date(d.year, d.month).toLocaleDateString("en-IN", { month: "long", year: "numeric" })}${kinds.length ? `, ${kinds.length} ${kinds.length === 1 ? "occasion" : "occasions"}` : ""}`}
              aria-pressed={isSelected}
              className={`rm-day${d.inMonth ? "" : " outside"}${isSelected ? " selected" : ""}`}
              onClick={() => {
                setMonth({ year: d.year, month: d.month });
                setSelected(d.day);
              }}
            >
              <span className="rm-day-num">{d.day}</span>
              <span className="rm-dots" aria-hidden="true">
                {kinds.map((k) => (
                  <i key={k} className={`kind-${k}`} />
                ))}
              </span>
            </button>
          );
        })}
      </div>
      <ul className="rm-legend" aria-label="Occasion colours">
        {(Object.keys(kindLabel) as OccasionKind[]).map((k) => (
          <li key={k}>
            <i className={`rm-dot kind-${k}`} />
            {kindLabel[k]}
          </li>
        ))}
      </ul>
    </div>
  );
}
function Reminders({ initialTab }: { initialTab: string }) {
  const { setBirthdayName, setDraft } = useWorkspace();
  const festival = initialTab === "festivals";
  const [month, setMonth] = useState({ year: 2026, month: festival ? 10 : 5 });
  const [selected, setSelected] = useState(2);
  const [showCalendar, setShowCalendar] = useState(false);
  useEffect(() => {
    setMonth({ year: 2026, month: festival ? 10 : 5 });
    setSelected(2);
  }, [festival]);
  const hasEvents =
    month.year === 2026 &&
    month.month === (festival ? 10 : 5) &&
    selected === 2;
  const counts = events.reduce(
    (acc, e) => {
      const k = eventKind(e);
      acc[k] = (acc[k] || 0) + 1;
      return acc;
    },
    {} as Partial<Record<OccasionKind, number>>,
  );
  return (
    <>
      <PageTitle
        title="Reminders"
        description="Be there for the moments that matter."
      />
      <div className="rm-bar">
        <div
          className="rm-toggle"
          role="group"
          aria-label="Reminder type"
          data-active={festival ? "festivals" : "birthdays"}
        >
          <span className="rm-toggle-thumb" aria-hidden="true" />
          <button
            type="button"
            aria-pressed={!festival}
            onClick={() => go("/reminders?tab=birthdays")}
          >
            <span className="rm-long">Birthdays & anniversaries</span>
            <span className="rm-short" aria-hidden="true">
              Birthdays
            </span>
          </button>
          <button
            type="button"
            aria-pressed={festival}
            onClick={() => go("/reminders?tab=festivals")}
          >
            Festivals
          </button>
        </div>
        <button
          type="button"
          className="rm-calendar-btn"
          aria-expanded={showCalendar}
          onClick={() => setShowCalendar(!showCalendar)}
        >
          <CalendarDays size={18} aria-hidden="true" />
          <span>Calendar</span>
        </button>
      </div>
      <div className="rm-layout">
        <section className="rm-main">
          <div className="rm-heading">
            <div>
              <h2>
                {new Date(month.year, month.month, selected).toLocaleDateString(
                  "en-IN",
                  { day: "numeric", month: "long", year: "numeric" },
                )}
              </h2>
              <p>
                {hasEvents
                  ? festival
                    ? "Festival reminder"
                    : "Today · 4 occasions"
                  : "No occasions recorded for this day"}
              </p>
            </div>
          </div>
          {hasEvents && !festival && (
            <ul className="rm-summary" aria-label="Occasions today">
              {(Object.keys(counts) as OccasionKind[]).map((k) => (
                <li key={k}>
                  {counts[k]} {kindLabel[k]}
                  {(counts[k] ?? 0) > 1 ? "s" : ""}
                </li>
              ))}
            </ul>
          )}
          {hasEvents ? (
            festival ? (
              <article className="rm-festival">
                <img src={asset(77)} alt="Diwali festival greeting" />
                <div>
                  <span className="rm-chip">Festival</span>
                  <h3>Diwali</h3>
                  <p>Biggest Hindu Festival · 2 Nov</p>
                  <Button
                    icon={MessageCircle}
                    onClick={() => go("/compose?kind=festival")}
                  >
                    Create bulk message
                  </Button>
                  <span className="sr-only">Send Bulk Message</span>
                </div>
              </article>
            ) : (
              <div className="rm-list">
                {events.map((e, i) => {
                  const kind = eventKind(e);
                  const KindIcon = kindIcon[kind];
                  return (
                    <article
                      className="rm-card"
                      data-occasion={kind}
                      key={e.name}
                    >
                      <div className="rm-lead">
                        {e.image !== undefined ? (
                          <img
                            className="rm-photo"
                            src={asset(e.image)}
                            alt=""
                            loading="lazy"
                          />
                        ) : (
                          <span className="rm-tile" aria-hidden="true">
                            <KindIcon size={24} />
                          </span>
                        )}
                        {e.image !== undefined && (
                          <span className="rm-badge" aria-hidden="true">
                            <KindIcon size={12} />
                          </span>
                        )}
                      </div>
                      <div className="rm-body">
                        <h3>{titleCase(e.name)}</h3>
                        <p className="rm-meta">
                          <span className="rm-chip">
                            {e.type === "Birthday" && kind === "child"
                              ? kindLabel.child
                              : e.type}
                          </span>
                          <span>{e.date}</span>
                        </p>
                        <p className="rm-note">
                          {i === 0
                            ? "A shared milestone"
                            : i === 3
                              ? "A little birthday thought"
                              : "A good day to reach out"}
                        </p>
                      </div>
                      <Button
                        secondary
                        icon={WhatsAppIcon}
                        className="rm-send"
                        onClick={() => {
                          setBirthdayName(e.name);
                          setDraft((d) => ({
                            ...initialDraft,
                            personal: d.personal,
                            text: composeMessage(
                              "birthday",
                              initialDraft,
                              e.name,
                            ),
                          }));
                          go("/compose?kind=birthday");
                        }}
                      >
                        Send message
                      </Button>
                    </article>
                  );
                })}
              </div>
            )
          ) : (
            <Panel>
              <Empty
                icon={CalendarDays}
                title="A quiet day on the calendar"
                description="Choose 2 June for the supplied birthday reminders, or 2 November for the festival reminder."
              >
                <Button
                  secondary
                  onClick={() => {
                    setMonth({ year: 2026, month: festival ? 10 : 5 });
                    setSelected(2);
                  }}
                >
                  Go to recorded occasions
                </Button>
              </Empty>
            </Panel>
          )}
          <p className="rm-footnote">
            <Heart size={16} aria-hidden="true" />
            Small moments make lasting relationships
          </p>
        </section>
        <aside className={`rm-aside${showCalendar ? " show-calendar" : ""}`}>
          <div className="rm-panel">
            <Calendar
              month={month}
              setMonth={setMonth}
              selected={selected}
              setSelected={setSelected}
            />
          </div>
          <div className="rm-aside-note">
            <Clock size={20} aria-hidden="true" />
            <h3>One place for every occasion</h3>
            <p>
              Birthdays, anniversaries, children’s birthdays, and festivals stay
              together on your calendar.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}

const flowSteps = ["Compose", "Recipients", "Review"];
function Steps({ active }: { active: number }) {
  return (
    <ol
      className="flow-progress"
      aria-label={`Step ${active + 1} of ${flowSteps.length}: ${flowSteps[active]}`}
    >
      {flowSteps.map((step, i) => (
        <li
          key={step}
          className={
            i < active ? "is-done" : i === active ? "is-current" : undefined
          }
          aria-current={i === active ? "step" : undefined}
        >
          <span className="flow-track">
            <span className="flow-fill" />
          </span>
          <span className="flow-label">
            {i < active && <Check size={12} aria-hidden="true" />}
            {step}
          </span>
        </li>
      ))}
    </ol>
  );
}
function Choice({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset className="opt-row">
      <legend>{label}</legend>
      <div className="opt-pills">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={value === o}
            className={value === o ? "is-selected" : undefined}
            onClick={() => onChange(o)}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
type TemplateDesign = {
  src: string;
  label: string;
  theme: "dark" | "light";
  place: "top" | "bottom";
};
const templateDesigns: Record<MessageDraft["kind"], TemplateDesign[]> = {
  birthday: [
    {
      src: "/assets/templates/birthday-candles.jpg",
      label: "Candles",
      theme: "dark",
      place: "bottom",
    },
    {
      src: "/assets/templates/birthday-marigold.jpg",
      label: "Marigold",
      theme: "dark",
      place: "bottom",
    },
    {
      src: "/assets/templates/birthday-balloons.jpg",
      label: "Balloons",
      theme: "dark",
      place: "top",
    },
    {
      src: "/assets/templates/birthday-sparkler.jpg",
      label: "Sparkler",
      theme: "light",
      place: "top",
    },
  ],
  festival: [
    {
      src: "/assets/templates/diwali-diya.jpg",
      label: "Diya",
      theme: "dark",
      place: "bottom",
    },
    {
      src: "/assets/templates/diwali-rangoli.jpg",
      label: "Rangoli",
      theme: "dark",
      place: "bottom",
    },
    {
      src: "/assets/templates/diwali-bokeh.jpg",
      label: "Glow",
      theme: "dark",
      place: "bottom",
    },
    {
      src: "/assets/templates/diwali-brass.jpg",
      label: "Brass",
      theme: "dark",
      place: "bottom",
    },
  ],
};
function TemplateImage({
  kind,
  index,
  name,
}: {
  kind: "birthday" | "festival";
  index: number;
  name: string;
}) {
  const designs = templateDesigns[kind];
  const design = designs[index] ?? designs[0];
  const birthday = kind === "birthday";
  const couple = birthday && name.includes("&");
  const photo = birthday
    ? recipients.find((p) => p.name === name)?.image
    : undefined;
  const occasion = birthday ? (couple ? "Anniversary" : "Birthday") : "Diwali";
  return (
    <div
      className={`tpl tpl-${design.theme} tpl-${design.place}`}
      role="img"
      aria-label={`${design.label} ${occasion.toLowerCase()} card`}
    >
      <img className="tpl-photo" src={design.src} alt="" loading="lazy" />
      <span className="tpl-shade" aria-hidden="true" />
      <div className="tpl-copy" aria-hidden="true">
        <span className="tpl-eyebrow">Kamdhenu wishes you</span>
        <strong className="tpl-title">
          Happy
          <br />
          {occasion}
        </strong>
        <span className="tpl-name">
          {photo !== undefined && <img src={asset(photo)} alt="" />}
          {birthday ? titleCase(name) : "Light, joy & prosperity"}
        </span>
      </div>
    </div>
  );
}
function MessagePreview({
  draft,
  name,
  compact = false,
}: {
  draft: MessageDraft;
  name: string;
  compact?: boolean;
}) {
  const text = draft.text.split(NAME_TOKEN).join("Rajesh");
  return (
    <div className={`wa-preview ${compact ? "is-compact" : ""}`}>
      <div className="wa-head">
        <WhatsAppIcon size={14} />
        WhatsApp preview
      </div>
      <div className="wa-bubble">
        <TemplateImage kind={draft.kind} index={draft.template} name={name} />
        <p>{text}</p>
        <small>
          10:42 AM <CheckCheck size={14} />
        </small>
      </div>
    </div>
  );
}
type MessageOption = "language" | "tone" | "length" | "type";

function MessageOptions({
  content,
  kind,
  name,
  onTemplate,
  onChoice,
}: {
  content: MessageContent;
  kind: MessageDraft["kind"];
  name: string;
  onTemplate: (template: number) => void;
  onChoice: (field: MessageOption, value: string) => void;
}) {
  const value = normalizeOptions(content);
  const choice = (field: MessageOption, label: string, options: string[]) => (
    <Choice
      label={label}
      options={options}
      value={value[field]}
      onChange={(next) => onChoice(field, next)}
    />
  );
  return (
    <>
      <div className="cm-block">
        <p className="cm-block-title">Card design</p>
        <div className="tpl-picker" role="radiogroup" aria-label="Card design">
          {templateDesigns[kind].map((design, i) => {
            const selected = content.template === i;
            return (
              <button
                key={design.src}
                type="button"
                role="radio"
                aria-checked={selected}
                className={`tpl-option ${selected ? "is-selected" : ""}`}
                onClick={() => onTemplate(i)}
              >
                <span className="tpl-frame">
                  <TemplateImage kind={kind} index={i} name={name} />
                </span>
                <span className="tpl-label">{design.label}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="cm-block opt-grid">
        {choice("language", "Language", LANGUAGES)}
        {choice("tone", "Tone", TONES)}
        {choice("length", "Length", LENGTHS)}
        {choice("type", "Greeting", GREETINGS)}
      </div>
    </>
  );
}

function Composer({
  kind,
  source = false,
}: {
  kind: "birthday" | "festival";
  source?: boolean;
}) {
  const { draft, setDraft, birthdayName, setBirthdayName, setDelivery } =
    useWorkspace();
  const birthday = kind === "birthday";
  const anniversary = birthday && birthdayName.includes("&");
  const nameFor = birthday ? birthdayName : "";
  const fresh = (): MessageDraft => {
    const base = {
      ...initialDraft,
      kind,
      type: birthday ? "With name" : "Without name",
    };
    return { ...base, text: composeMessage(kind, base, nameFor) };
  };
  const [previousText, setPreviousText] = useState("");
  useEffect(() => {
    if (source) {
      writeStored("draft-before-source", draft);
      setBirthdayName("RAJIV BHAIYA");
      setDraft({ ...fresh(), text: birthday ? birthdayText : festivalText });
      return;
    }
    if (draft.kind !== kind)
      setDraft(
        readStored<MessageDraft>("draft:" + kind, {
          ...fresh(),
          personal: draft.personal,
        }),
      );
  }, [kind, source]);
  // Drafts saved before the option labels changed get rebuilt once.
  useEffect(() => {
    if (draft.kind !== kind) return;
    const normal = normalizeOptions(draft);
    if (
      normal.language !== draft.language ||
      normal.tone !== draft.tone ||
      normal.length !== draft.length ||
      normal.type !== draft.type
    )
      setDraft((d) => ({
        ...d,
        ...normalizeOptions(d),
        text: composeMessage(kind, normalizeOptions(d), nameFor),
      }));
  }, [draft.kind, draft.language, draft.tone, draft.length, draft.type]);
  const current = draft.kind === kind ? draft : fresh();
  const update = (patch: Partial<MessageDraft>) =>
    setDraft((d) => ({ ...d, ...patch }));
  const setChoice = (field: MessageOption, value: string) => {
    if (normalizeOptions(current)[field] === value) return;
    setPreviousText(current.text);
    const next = { ...normalizeOptions(current), [field]: value };
    update({ [field]: value, text: composeMessage(kind, next, nameFor) });
  };
  const person = recipients.find((r) => r.name === birthdayName);
  return (
    <div className="cm">
      <header className="cm-head">
        <h1>
          {birthday
            ? anniversary
              ? "Anniversary message"
              : "Birthday message"
            : "Diwali message"}
        </h1>
        <p className="cm-for">
          {birthday ? (
            <Avatar index={person?.image} name={birthdayName} size="small" />
          ) : (
            <span className="cm-for-icon" aria-hidden="true">
              <Users size={15} />
            </span>
          )}
          <span>
            <strong>{birthday ? titleCase(birthdayName) : "Diwali"}</strong>
            {birthday
              ? ` · ${anniversary ? "Anniversary" : "Birthday"}, 2 Jun`
              : " · 2 Nov · Bulk message"}
          </span>
        </p>
      </header>
      {!birthday && <Steps active={0} />}
      <div className="cm-layout">
        <div className="cm-main">
          <section className="cm-card">
            <MessageOptions
              content={current}
              kind={kind}
              name={birthdayName}
              onTemplate={(template) => update({ template })}
              onChoice={setChoice}
            />
            <div className="cm-block">
              <div className="cm-text-head">
                <label htmlFor="message-text" className="cm-block-title">
                  Message
                </label>
                <span>{current.text.length} characters</span>
              </div>
              <textarea
                id="message-text"
                className="cm-textarea"
                rows={9}
                value={current.text}
                onChange={(e) => update({ text: e.target.value })}
              />
              <div className="cm-text-foot">
                <span>
                  {current.text.includes(NAME_TOKEN)
                    ? `${NAME_TOKEN} becomes each contractor’s first name`
                    : "Edit freely before sending"}
                </span>
                <div>
                  {previousText && (
                    <button
                      type="button"
                      className="text-button"
                      onClick={() => {
                        update({ text: previousText });
                        setPreviousText("");
                      }}
                    >
                      Undo
                    </button>
                  )}
                  <button
                    type="button"
                    className="text-button"
                    onClick={() => {
                      setPreviousText(current.text);
                      update({ text: composeMessage(kind, current, nameFor) });
                    }}
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>
          </section>
          <div className="cm-action">
            <Button
              disabled={!current.text.trim()}
              icon={ArrowRight}
              onClick={() => {
                if (birthday) {
                  setDelivery(null);
                  go("/recipients?state=birthday");
                } else go("/recipients");
              }}
            >
              {birthday ? "Review message" : "Choose recipients"}
            </Button>
          </div>
        </div>
        <aside className="cm-preview">
          <p className="cm-block-title">Preview</p>
          <MessagePreview draft={current} name={birthdayName} />
        </aside>
      </div>
    </div>
  );
}
function variantMessage(
  kind: "birthday" | "festival",
  d: MessageContent,
  name: string,
) {
  return composeMessage(kind, d, name);
}

function Recipients({ preset }: { preset: string }) {
  const {
    draft,
    setDraft,
    selected,
    setSelected,
    birthdayName,
    setDelivery,
    toast,
  } = useWorkspace();
  const birthday = preset === "birthday";
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState(
    preset === "personalised" ? "Muslim" : "All",
  );
  const [editing, setEditing] = useState<string | null>(
    preset === "personalised" ? "israel" : null,
  );
  const [review, setReview] = useState(birthday);
  const [personal, setPersonal] = useState<MessageContent>(() => ({
    ...recipientMessage(draft, "israel"),
    text: draft.personal.israel
      ? recipientMessage(draft, "israel").text
      : personalText,
  }));
  const [previousPersonalText, setPreviousPersonalText] = useState<
    string | null
  >(null);
  useEffect(() => {
    if (preset === "all")
      setSelected(
        recipients.filter((r) => r.religion === "Hindu").map((r) => r.id),
      );
    if (preset === "selected") setSelected(["nillu", "nagendra"]);
    if (preset === "personalised") {
      setEditing("israel");
      setFilter("Muslim");
      setDraft((d) => ({ ...d, kind: "festival", text: festivalText }));
    }
  }, [preset]);
  const filtered = recipients.filter(
    (r) =>
      (filter === "All" || r.religion === filter) &&
      `${r.name} ${r.place}`.toLowerCase().includes(query.toLowerCase()),
  );
  const selectedPeople = recipients.filter((r) => selected.includes(r.id));
  const customizedPeople = birthday
    ? []
    : selectedPeople.filter((p) => draft.personal[p.id]);
  const editingPerson = recipients.find((r) => r.id === editing);
  const allFiltered =
    filtered.length > 0 && filtered.every((r) => selected.includes(r.id));
  const send = () => {
    try {
      const delivery = createDelivery(
        birthday ? "birthday" : "festival",
        birthday
          ? [
              recipients.find((r) => r.name === birthdayName)?.id ||
                "event:" + birthdayName,
            ]
          : selected,
        draft.text,
      );
      setDelivery({
        ...delivery,
        template: draft.template,
        customMessages: Object.fromEntries(
          customizedPeople.map((person) => [
            person.id,
            recipientMessage(draft, person.id),
          ]),
        ),
      });
      go(`/success?kind=${birthday ? "birthday" : "festival"}`);
    } catch (e) {
      toast((e as Error).message);
    }
  };
  return (
    <>
      <button
        className="back-link"
        onClick={() =>
          go(`/compose?kind=${birthday ? "birthday" : "festival"}`)
        }
      >
        <ArrowLeft size={16} />
        Edit message
      </button>
      <PageTitle
        title={review ? "One last look" : "Who would you like to reach?"}
        description={
          review
            ? "Check the message and recipients before you confirm."
            : "Choose recipients and add a personal touch where it matters."
        }
      />
      {!birthday && <Steps active={review ? 2 : 1} />}
      {review ? (
        <div className="review-message-layout">
          <Panel
            title={
              birthday ? "Recipient" : `${selected.length} selected recipients`
            }
            meta={
              !birthday && (
                <button
                  className="icon-button edit-selection-button"
                  onClick={() => setReview(false)}
                  aria-label="Edit selection"
                  title="Edit selection"
                >
                  <PenLine size={16} />
                </button>
              )
            }
          >
            {birthday ? (
              <div className="composer-recipient">
                <Avatar
                  index={recipients.find((r) => r.name === birthdayName)?.image}
                  name={birthdayName}
                />
                <div>
                  <strong>{titleCase(birthdayName)}</strong>
                  <span>
                    {birthdayName.includes("&") ? "Anniversary" : "Birthday"} ·
                    2 Jun
                  </span>
                </div>
              </div>
            ) : (
              <div className="review-recipient-list">
                {selectedPeople.map((p) => (
                  <div className="review-recipient" key={p.id}>
                    <Avatar index={p.image} name={p.name} size="small" />
                    <div>
                      <strong>{titleCase(p.name)}</strong>
                      <small>{p.place}</small>
                    </div>
                    {draft.personal[p.id] && <Tag>Customized</Tag>}
                  </div>
                ))}
              </div>
            )}
            <div className="review-actions">
              <Button
                disabled={!birthday && !selected.length}
                icon={Send}
                onClick={send}
              >
                {birthday
                  ? "Confirm birthday message"
                  : `Confirm · ${selected.length} recipients`}
              </Button>
            </div>
          </Panel>
          <div>
            <MessagePreview draft={draft} name={birthdayName} />
            {customizedPeople.length > 0 && (
              <Panel title="Customized messages">
                {customizedPeople.map((person) => (
                  <div className="personal-review" key={person.id}>
                    <div className="personal-review-head">
                      <Avatar index={person.image} name={person.name} />
                      <strong>{titleCase(person.name)}</strong>
                    </div>
                    <MessagePreview
                      draft={{
                        ...draft,
                        ...recipientMessage(draft, person.id),
                        kind: "festival",
                      }}
                      name={person.name}
                      compact
                    />
                  </div>
                ))}
              </Panel>
            )}
          </div>
        </div>
      ) : (
        <div className="recipients-layout">
          <Panel className="recipient-panel">
            <div className="recipient-tools">
              <SearchInput
                value={query}
                setValue={setQuery}
                placeholder="Search recipients"
                label="Search recipients"
              />
              <div className="filter-chips" aria-label="Recipient groups">
                {["All", "Hindu", "Muslim", "Jain", "Christian"].map((f) => (
                  <button
                    key={f}
                    className={filter === f ? "selected" : ""}
                    aria-pressed={filter === f}
                    onClick={() => setFilter(f)}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <div className="select-all-row">
                <label>
                  <input
                    type="checkbox"
                    checked={allFiltered}
                    disabled={!filtered.length}
                    onChange={() =>
                      setSelected(
                        toggleFiltered(
                          selected,
                          filtered.map((r) => r.id),
                        ),
                      )
                    }
                  />
                  {allFiltered ? "Clear this list" : "Select this list"}
                  <span>{filtered.length} in view</span>
                </label>
                <span>
                  {selected.length
                    ? `${selected.length} chosen`
                    : "Nobody chosen yet"}
                </span>
              </div>
            </div>
            <div className="recipient-list">
              {filtered.length ? (
                filtered.map((p) => (
                  <div
                    className={`recipient-row ${selected.includes(p.id) ? "is-selected" : ""}`}
                    key={p.id}
                  >
                    <label className="recipient-checkbox">
                      <input
                        type="checkbox"
                        aria-label={`Select ${titleCase(p.name)}`}
                        checked={selected.includes(p.id)}
                        onChange={() =>
                          setSelected(toggleSelection(selected, p.id))
                        }
                      />
                      <Avatar index={p.image} name={p.name} />
                      <span>
                        <strong>{titleCase(p.name)}</strong>
                        <small>{p.place}</small>
                      </span>
                    </label>
                    <Tag>{p.religion}</Tag>
                    <button
                      className={`personalize-button ${draft.personal[p.id] ? "is-customized" : ""}`}
                      aria-label={`Customize message for ${titleCase(p.name)}`}
                      onClick={() => {
                        setEditing(p.id);
                        setPersonal(recipientMessage(draft, p.id));
                        setPreviousPersonalText(null);
                      }}
                    >
                      <PenLine size={16} />
                      <span>
                        {draft.personal[p.id] ? "Customized" : "Customize"}
                      </span>
                    </button>
                  </div>
                ))
              ) : (
                <Empty
                  title="No recipients in this view"
                  description="Try another group or search term."
                />
              )}
            </div>
          </Panel>
          <aside className="selection-aside">
            <Panel
              title={selected.length ? "Your selection" : undefined}
              meta={
                selected.length ? (
                  <span className="inline-count">{selected.length}</span>
                ) : undefined
              }
            >
              {selectedPeople.length ? (
                <>
                  <div className="selected-stack">
                    {selectedPeople.slice(0, 5).map((p) => (
                      <Avatar
                        key={p.id}
                        index={p.image}
                        name={p.name}
                        size="small"
                      />
                    ))}
                  </div>
                  <p className="selection-names">
                    {selectedPeople
                      .slice(0, 3)
                      .map((p) => titleCase(p.name))
                      .join(", ")}
                    {selectedPeople.length > 3
                      ? ` +${selectedPeople.length - 3} more`
                      : ""}
                  </p>
                </>
              ) : (
                <div className="selection-empty">
                  <span className="selection-empty-icon" aria-hidden="true">
                    <Users size={18} />
                  </span>
                  <div>
                    <strong>Nobody chosen yet</strong>
                    <p>Tap a name below to include them in this message.</p>
                  </div>
                </div>
              )}
              {selected.length > 0 && (
                <>
                  <div className="selection-summary">
                    <span>Occasion</span>
                    <strong>Diwali · 2 Nov</strong>
                    <span>Language</span>
                    <strong>{draft.language}</strong>
                    <span>Greeting</span>
                    <strong>{draft.type}</strong>
                  </div>
                  <Button icon={ArrowRight} onClick={() => setReview(true)}>
                    Review message
                  </Button>
                  <button
                    className="text-button selection-clear"
                    onClick={() => setSelected([])}
                  >
                    Clear selection
                  </button>
                </>
              )}
            </Panel>
            <div className="inline-notice compact">
              <ShieldCheck size={17} />
              <p>
                Only selected recipients are included. You can review every
                message before you confirm.
              </p>
            </div>
            {preset === "larger" && (
              <div className="source-selection-note">
                <p>Original selection reference</p>
                <strong>+54</strong>
                <span>NILLU BHAIYA, NAGENDRA</span>
                <small>
                  The source names 13 recipients. Additional identities were not
                  supplied.
                </small>
              </div>
            )}
          </aside>
        </div>
      )}
      {editingPerson && (
        <Modal
          title={`Customize message for ${titleCase(editingPerson.name)}`}
          onClose={() => setEditing(null)}
          wide
        >
          <div className="modal-body recipient-customizer">
            <div className="composer-recipient">
              <Avatar index={editingPerson.image} name={editingPerson.name} />
              <div>
                <strong>{titleCase(editingPerson.name)}</strong>
                <span>{editingPerson.place}</span>
              </div>
              <Tag>{editingPerson.religion}</Tag>
            </div>
            <p className="hint">Changes apply only to this recipient.</p>
            <MessageOptions
              content={personal}
              kind="festival"
              name={editingPerson.name}
              onTemplate={(template) =>
                setPersonal((current) => ({ ...current, template }))
              }
              onChoice={(field, value) => {
                if (personal[field] === value) return;
                setPreviousPersonalText(personal.text);
                const next = { ...personal, [field]: value };
                setPersonal({
                  ...next,
                  text: variantMessage(
                    "festival",
                    next,
                    editingPerson.name,
                  ).replace(
                    "Rajesh ji,",
                    () => `${titleCase(editingPerson.name)} ji,`,
                  ),
                });
              }}
            />
            <label className="message-label" htmlFor="personal-message">
              Message text
            </label>
            <textarea
              id="personal-message"
              rows={9}
              value={personal.text}
              onChange={(e) =>
                setPersonal({ ...personal, text: e.target.value })
              }
            />
            {previousPersonalText !== null && (
              <button
                className="text-button"
                type="button"
                onClick={() => {
                  setPersonal({ ...personal, text: previousPersonalText });
                  setPreviousPersonalText(null);
                }}
              >
                Undo text change
              </button>
            )}
            <div className="modal-actions">
              <Button secondary onClick={() => setEditing(null)}>
                Cancel
              </Button>
              <Button
                disabled={!personal.text.trim()}
                icon={Check}
                onClick={() => {
                  setDraft((d) => ({
                    ...d,
                    personal: { ...d.personal, [editingPerson.id]: personal },
                  }));
                  setEditing(null);
                  toast("Customized message saved");
                }}
              >
                Save message
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}

function Success({
  kind,
  sourceCount,
}: {
  kind: "birthday" | "festival";
  sourceCount: string | null;
}) {
  const { delivery, draft, birthdayName } = useWorkspace();
  const [show, setShow] = useState(true);
  const count = sourceCount
    ? Number(sourceCount)
    : delivery?.recipientIds.length || 0;
  const reference = !!sourceCount || !delivery || delivery.kind !== kind;
  const birthday = kind === "birthday";
  return (
    <div className="success-page">
      <span className="success-icon">
        <CheckCheck size={34} />
      </span>
      <h1>
        {birthday
          ? "A thoughtful wish, ready to go"
          : "A little connection goes a long way"}
      </h1>
      <p>
        {reference
          ? birthday
            ? "Message has been sent successfully to Rajiv Bhaiya!"
            : `Message has been sent successfully to ${count} Contractors.`
          : birthday
            ? `Your ${birthdayName.includes("&") ? "anniversary" : "birthday"} message for ${titleCase(birthdayName)} is ready.`
            : `Your Diwali message was prepared for ${count} ${count === 1 ? "contractor" : "contractors"}.`}
      </p>
      {reference && (
        <div className="demo-disclaimer">
          <ShieldCheck size={16} />
          This reproduces the source “Message Sent” state.
        </div>
      )}
      <div className="success-actions">
        <Button icon={Home} onClick={() => go("/overview")}>
          Back to home
        </Button>
        <Button secondary icon={Eye} onClick={() => setShow(!show)}>
          {show ? "Hide message" : "Preview message"}
        </Button>
      </div>
      {show && (
        <div className="success-previews">
          <MessagePreview
            draft={{
              ...draft,
              kind,
              template: reference
                ? draft.template
                : (delivery?.template ?? draft.template),
              text: reference
                ? birthday
                  ? birthdayText
                  : festivalPreviewText
                : delivery?.text || draft.text,
            }}
            name={reference && birthday ? "RAJIV BHAIYA" : birthdayName}
          />
          {!birthday && reference && (
            <Panel title="Customized message">
              <p className="preserve-lines">{personalText}</p>
              <div className="review-recipient">
                <Avatar index={8} name="Nazir" size="small" />
                <span>NAZIR · Begusarai - Bihar · Muslim</span>
              </div>
              <div className="review-recipient">
                <Avatar index={94} name="Israel Bhai" size="small" />
                <span>ISRAEL BHAI · Begusarai, Bihar · Muslim</span>
              </div>
            </Panel>
          )}
          {!reference &&
            Object.entries(delivery?.customMessages ?? {}).map(
              ([id, content]) => {
                const name =
                  recipients.find((person) => person.id === id)?.name ?? id;
                return (
                  <Panel
                    key={id}
                    title={`Customized message for ${titleCase(name)}`}
                  >
                    <MessagePreview
                      draft={{ ...draft, ...content, kind }}
                      name={name}
                      compact
                    />
                  </Panel>
                );
              },
            )}
        </div>
      )}
    </div>
  );
}
type TejasMessage = { id: number; from: "me" | "tejas"; text: string; at: number };
type VoiceState = "listening" | "thinking" | "speaking";
const tejasTime = (at: number) =>
  new Date(at)
    .toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })
    .replace(/\s?(am|pm)$/i, (m) => ` ${m.trim().toLowerCase()}`);
const greetingFor = (date = new Date()) => {
  const h = date.getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
};
function tejasReply(question: string) {
  const q = question.toLowerCase();
  const name = (i: number) => titleCase(contractors[i]?.name ?? "");
  if (q.includes("birthday") || q.includes("wish"))
    return `${name(3)}'s birthday is coming up. Here's a short wish you can send: "Happy birthday, ${name(3)} ji! Thank you for your trust and partnership. Wishing you good health and a great year ahead." Want it in Hindi too?`;
  if (q.includes("festival") || q.includes("diwali") || q.includes("greeting"))
    return "For Diwali, keep it warm and short: \"Wishing you and your family a bright and prosperous Diwali. Thank you for building with us this year.\" I can make it more formal or add their name.";
  if (q.includes("follow") || q.includes("meeting") || q.includes("visit"))
    return `${name(1)} and ${name(0)} haven't had a meeting in over three weeks. A quick call this week would keep things warm. ${name(4)} is due next.`;
  if (q.includes("target") || q.includes("sales"))
    return "You need ₹15L+ more to reach this month's target. Your top three contractors by output can close most of that gap with one more order each.";
  if (q.includes("top") || q.includes("best") || q.includes("contractor"))
    return `Your strongest relationships right now are ${name(4)}, ${name(2)} and ${name(0)}, based on loyalty and utilization.`;
  return "I can help with contractor details, follow-ups, your target, and birthday or festival messages. What would you like to know?";
}
function TejasOrb({
  state = "idle",
  level = 0,
  size = "large",
}: {
  state?: VoiceState | "idle";
  level?: number;
  size?: "large" | "small";
}) {
  return (
    <span
      className={`tejas-orb is-${size} is-${state}`}
      style={{ "--level": level.toFixed(3) } as React.CSSProperties}
      aria-hidden="true"
    >
      <span className="tejas-orb-sphere">
        <i className="cloud c1" />
        <i className="cloud c2" />
        <i className="cloud c3" />
        <i className="cloud c4" />
        <i className="shine" />
      </span>
    </span>
  );
}
const demoLines = [
  "How far is my target this month?",
  "Who needs a follow-up this week?",
  "Draft a birthday wish for Rajiv",
];
const keywordLabels: [RegExp, string][] = [
  [/^target/, "Target"],
  [/^(follow|meeting|visit)/, "Follow-up"],
  [/^birthday/, "Birthday"],
  [/^(diwali|festival|greeting)/, "Festival"],
  [/^contractors?$/, "Contractors"],
];
function detectKeyword(word: string) {
  const w = word.toLowerCase().replace(/[^a-z-]/g, "");
  return keywordLabels.find(([re]) => re.test(w))?.[1] ?? null;
}
const thinkingOrSpeaking = (s: VoiceState) => s !== "listening";
function VoiceMode({
  onClose,
  onAsk,
}: {
  onClose: () => void;
  onAsk: (text: string) => string;
}) {
  const [state, setState] = useState<VoiceState>("listening");
  const [muted, setMuted] = useState(false);
  const [caption, setCaption] = useState("");
  const [round, setRound] = useState(0);
  const [waveLevel, setWaveLevel] = useState(0);
  const [demo, setDemo] = useState(false);
  const [keywords, setKeywords] = useState<string[]>([]);
  const demoTimers = useRef<number[]>([]);
  const demoIndex = useRef(0);
  const clearDemo = () => {
    demoTimers.current.forEach((t) => window.clearTimeout(t));
    demoTimers.current = [];
    setDemo(false);
  };
  const runDemo = () => {
    clearDemo();
    const line = demoLines[demoIndex.current % demoLines.length];
    demoIndex.current += 1;
    const words = line.split(" ");
    const timers: number[] = [];
    setDemo(true);
    setMuted(false);
    setKeywords([]);
    setCaption("");
    setState("listening");
    words.forEach((word, i) => {
      timers.push(
        window.setTimeout(() => {
          setCaption(words.slice(0, i + 1).join(" "));
          const label = detectKeyword(word);
          if (label) setKeywords((k) => (k.includes(label) ? k : [...k, label]));
        }, 350 + i * 260),
      );
    });
    const heardAt = 350 + words.length * 260 + 500;
    timers.push(
      window.setTimeout(() => {
        setDemo(false);
        setState("thinking");
      }, heardAt),
    );
    timers.push(
      window.setTimeout(() => {
        const answer = onAsk(line);
        setCaption(answer);
        setKeywords([]);
        speak(answer);
      }, heardAt + 900),
    );
    demoTimers.current = timers;
  };
  const speechSupported =
    "SpeechRecognition" in window || "webkitSpeechRecognition" in window;
  const speak = (text: string) => {
    if (!("speechSynthesis" in window)) {
      setState("listening");
      setRound((r) => r + 1);
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-IN";
    u.rate = 1.02;
    let done = false;
    let watchdog = 0;
    const finish = () => {
      if (done) return;
      done = true;
      clearTimeout(watchdog);
      setCaption("");
      setState("listening");
      setRound((r) => r + 1);
    };
    u.onend = finish;
    u.onerror = finish;
    watchdog = window.setTimeout(() => {
      speechSynthesis.cancel();
      finish();
    }, 4000 + text.length * 90);
    speechSynthesis.cancel();
    setState("speaking");
    speechSynthesis.speak(u);
  };
  useEffect(() => {
    if (state === "thinking") return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const s = (t - start) / 1000;
      setWaveLevel(
        state === "speaking"
          ? 0.45 + 0.3 * Math.sin(s * 9) * Math.sin(s * 2.3) + 0.15 * Math.sin(s * 17)
          : 0.2 + 0.1 * Math.sin(s * 2.5),
      );
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      setWaveLevel(0);
    };
  }, [state]);
  useEffect(() => {
    if (state !== "listening" || muted || !speechSupported || demo) return;
    const Recognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const rec = new Recognition();
    rec.lang = "en-IN";
    rec.interimResults = true;
    rec.continuous = false;
    let finalText = "";
    let stopped = false;
    rec.onresult = (e: any) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) finalText += e.results[i][0].transcript;
        else interim += e.results[i][0].transcript;
      }
      setCaption((finalText + interim).trim());
    };
    rec.onend = () => {
      if (stopped) return;
      const said = finalText.trim();
      if (!said) {
        setRound((r) => r + 1);
        return;
      }
      setState("thinking");
      setTimeout(() => {
        const answer = onAsk(said);
        setCaption(answer);
        speak(answer);
      }, 800);
    };
    rec.onerror = (e: any) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        stopped = true;
        setMuted(true);
      }
    };
    try {
      rec.start();
    } catch {}
    return () => {
      stopped = true;
      rec.abort();
    };
  }, [state, muted, round, demo]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      demoTimers.current.forEach((t) => window.clearTimeout(t));
      if ("speechSynthesis" in window) speechSynthesis.cancel();
    };
  }, []);
  const label = !speechSupported
    ? "Voice isn't supported in this browser"
    : muted
      ? "Mic is off"
      : state === "listening"
        ? caption
          ? "Listening"
          : "Go ahead, I'm listening"
        : state === "thinking"
          ? "Thinking"
          : "Tejas is speaking";
  return createPortal(
    <div className="voice-mode" role="dialog" aria-modal="true" aria-label="Talk to Tejas">
      <header className="voice-top">
        <span>Tejas</span>
        <small>Voice</small>
      </header>
      <div className="voice-stage">
        <TejasOrb
          state={muted ? "idle" : state}
          level={waveLevel}
        />
      </div>
      <div className="voice-caption" aria-live="polite">
        <strong>{label}</strong>
        {caption && <p>{caption}</p>}
        {keywords.length > 0 && (
          <ul className="voice-keywords" aria-label="Detected keywords">
            {keywords.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        )}
      </div>
      <div className="voice-controls">
        <button
          type="button"
          className={`voice-btn ${muted ? "is-off" : ""}`}
          aria-label={muted ? "Turn mic on" : "Turn mic off"}
          aria-pressed={muted}
          onClick={() => {
            if ("speechSynthesis" in window) speechSynthesis.cancel();
            setCaption("");
            setState("listening");
            setMuted((m) => !m);
          }}
        >
          {muted ? <MicOff size={24} /> : <Mic size={24} />}
        </button>
        <button
          type="button"
          className="voice-btn"
          aria-label="Run demo"
          disabled={demo || thinkingOrSpeaking(state)}
          onClick={runDemo}
        >
          <Play size={22} />
        </button>
        <button
          type="button"
          className="voice-btn is-close"
          aria-label="End voice chat"
          onClick={onClose}
        >
          <X size={26} />
        </button>
      </div>
    </div>,
    document.body,
  );
}
function TejasChat() {
  const { rm } = useWorkspace();
  const [messages, setMessages] = useState<TejasMessage[]>([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [voice, setVoice] = useState(false);
  const idRef = useRef(0);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const firstName = rm.name.split(" ")[0];
  const suggestions = [
    { icon: Clock, title: "Who needs a follow-up?", hint: "Contractors you haven't met lately" },
    { icon: Cake, title: "Draft a birthday wish", hint: "For an upcoming birthday" },
    { icon: Gift, title: "Diwali greeting", hint: "A short festival message" },
    { icon: TrendingUp, title: "How far is my target?", hint: "This month's progress" },
  ];
  const add = (from: TejasMessage["from"], text: string) =>
    setMessages((m) => [...m, { id: ++idRef.current, from, text, at: Date.now() }]);
  const send = (text: string) => {
    const clean = text.trim();
    if (!clean || thinking) return;
    add("me", clean);
    setInput("");
    setThinking(true);
    setTimeout(() => {
      add("tejas", tejasReply(clean));
      setThinking(false);
    }, 900);
  };
  const askByVoice = (text: string) => {
    const answer = tejasReply(text);
    add("me", text);
    add("tejas", answer);
    return answer;
  };
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end", behavior: "smooth" });
  }, [messages, thinking]);
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [input]);
  const empty = messages.length === 0;
  return (
    <section className={`tejas ${empty ? "is-empty" : ""}`} aria-label="Ask Tejas">
      {empty ? (
        <div className="tejas-welcome">
          <TejasOrb size="small" />
          <h1>
            {greetingFor()}, {firstName}
          </h1>
          <p>
            I'm Tejas, your relationship assistant. Ask about contractors,
            follow-ups, your target, or a message to send.
          </p>
          <ul className="tejas-starters">
            {suggestions.map((s) => (
              <li key={s.title}>
                <button type="button" onClick={() => send(s.title)}>
                  <s.icon size={18} aria-hidden="true" />
                  <span>
                    <strong>{s.title}</strong>
                    <small>{s.hint}</small>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="tejas-thread" role="log" aria-live="polite">
          <p className="tejas-day">
            <span>Today</span>
          </p>
          {messages.map((m) =>
            m.from === "tejas" ? (
              <article key={m.id} className="tejas-msg from-tejas">
                <TejasOrb size="small" />
                <div>
                  <header>
                    <strong>Tejas</strong>
                    <time dateTime={new Date(m.at).toISOString()}>
                      {tejasTime(m.at)}
                    </time>
                  </header>
                  <p>{m.text}</p>
                </div>
              </article>
            ) : (
              <article key={m.id} className="tejas-msg from-me">
                <p>{m.text}</p>
                <time dateTime={new Date(m.at).toISOString()}>
                  {tejasTime(m.at)}
                </time>
              </article>
            ),
          )}
          {thinking && (
            <article className="tejas-msg from-tejas">
              <TejasOrb size="small" state="thinking" />
              <div>
                <header>
                  <strong>Tejas</strong>
                </header>
                <p className="tejas-typing" aria-label="Tejas is typing">
                  <i />
                  <i />
                  <i />
                </p>
              </div>
            </article>
          )}
          <div ref={endRef} />
        </div>
      )}
      <form
        className="tejas-composer"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <div className="tejas-field">
          <textarea
            ref={inputRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(input);
              }
            }}
            placeholder="Message Tejas"
            aria-label="Message Tejas"
          />
          {input.trim() ? (
            <button
              type="submit"
              className="tejas-send"
              aria-label="Send message"
              disabled={thinking}
            >
              <ArrowUp size={20} />
            </button>
          ) : (
            <button
              type="button"
              className="tejas-voice"
              aria-label="Talk to Tejas"
              onClick={() => setVoice(true)}
            >
              <Mic size={20} />
            </button>
          )}
        </div>
      </form>
      {voice && <VoiceMode onClose={() => setVoice(false)} onAsk={askByVoice} />}
    </section>
  );
}
function Account() {
  const { rm } = useWorkspace();
  const [editing, setEditing] = useState(false);
  const tenure = yearsSince(rm.joined);
  const districts = rm.territory
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return (
    <div className="acct">
      <section className="panel acct-card" aria-label="Your profile">
        <RmAvatar size="profile" />
        <div className="acct-identity">
          <h1>{rm.name}</h1>
          <p>
            <MapPin size={15} aria-hidden="true" />
            {rm.base}
            <span className="divider-dot" />
            {rm.zone}
          </p>
        </div>
        <div className="acct-badges">
          <Tag>{rm.role}</Tag>
          <Tag>ID {rm.employeeId}</Tag>
        </div>
        <dl className="acct-stats">
          <div>
            <dt>Contractors</dt>
            <dd>50</dd>
          </div>
          <div>
            <dt>Req. Target</dt>
            <dd>15L+</dd>
          </div>
          <div>
            <dt>With Kamdhenu</dt>
            <dd>{tenure === null ? "–" : `${tenure} yrs`}</dd>
          </div>
        </dl>
        <Button
          secondary
          icon={PenLine}
          className="acct-edit"
          onClick={() => setEditing(true)}
        >
          Edit profile
        </Button>
      </section>

      <Panel title="Contact" className="acct-panel">
        <ul className="acct-list">
          <li>
            <Phone size={18} aria-hidden="true" />
            <div>
              <span>Phone</span>
              <a href={`tel:${rm.phone.replace(/\s/g, "")}`}>{rm.phone}</a>
            </div>
          </li>
          <li>
            <Mail size={18} aria-hidden="true" />
            <div>
              <span>Email</span>
              <a href={`mailto:${rm.email}`}>{rm.email}</a>
            </div>
          </li>
          <li>
            <Building2 size={18} aria-hidden="true" />
            <div>
              <span>Office</span>
              <strong>{rm.office}</strong>
            </div>
          </li>
        </ul>
      </Panel>

      <Panel title="Work" className="acct-panel">
        <ul className="acct-list">
          <li>
            <Briefcase size={18} aria-hidden="true" />
            <div>
              <span>Role</span>
              <strong>
                {rm.role} · {rm.zone}
              </strong>
            </div>
          </li>
          <li>
            <UserRound size={18} aria-hidden="true" />
            <div>
              <span>Reports to</span>
              <strong>{rm.reportsTo}</strong>
            </div>
          </li>
          <li>
            <MapPin size={18} aria-hidden="true" />
            <div>
              <span>Territory</span>
              {districts.length ? (
                <div className="acct-chips">
                  {districts.map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </div>
              ) : (
                <strong>–</strong>
              )}
            </div>
          </li>
          <li>
            <Globe size={18} aria-hidden="true" />
            <div>
              <span>Languages</span>
              <strong>{rm.languages}</strong>
            </div>
          </li>
          <li>
            <CalendarDays size={18} aria-hidden="true" />
            <div>
              <span>Joined</span>
              <strong>{formatJoined(rm.joined)}</strong>
            </div>
          </li>
        </ul>
      </Panel>

      {editing && <AccountEditor onClose={() => setEditing(false)} />}
    </div>
  );
}
function resizePhoto(file: File, size = 320) {
  return new Promise<string>((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const side = Math.min(img.width, img.height);
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = size;
      canvas
        .getContext("2d")!
        .drawImage(
          img,
          (img.width - side) / 2,
          (img.height - side) / 2,
          side,
          side,
          0,
          0,
          size,
          size,
        );
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read image"));
    };
    img.src = url;
  });
}
const rmFields: {
  key: Exclude<keyof RmProfile, "photo">;
  label: string;
  type?: string;
  wide?: boolean;
}[] = [
  { key: "name", label: "Full name", wide: true },
  { key: "role", label: "Role" },
  { key: "zone", label: "Zone" },
  { key: "employeeId", label: "Employee ID" },
  { key: "joined", label: "Joined", type: "date" },
  { key: "phone", label: "Phone", type: "tel" },
  { key: "email", label: "Email", type: "email" },
  { key: "base", label: "Base city", wide: true },
  { key: "office", label: "Office address", wide: true },
  { key: "reportsTo", label: "Reports to", wide: true },
  { key: "territory", label: "Territory (comma separated)", wide: true },
  { key: "languages", label: "Languages", wide: true },
];
function AccountEditor({ onClose }: { onClose: () => void }) {
  const { rm, setRm, toast } = useWorkspace();
  const [form, setForm] = useState<RmProfile>(rm);
  const [photoError, setPhotoError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const pickPhoto = async (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setPhotoError("Choose an image file.");
      return;
    }
    try {
      const photo = await resizePhoto(file);
      setForm((f) => ({ ...f, photo }));
      setPhotoError("");
    } catch {
      setPhotoError("That image couldn't be read. Try another.");
    }
  };
  return (
    <Modal title="Edit profile" onClose={onClose} className="acct-modal">
      <form
        className="modal-body acct-form"
        onSubmit={(e) => {
          e.preventDefault();
          setRm({ ...form, name: form.name.trim() || rm.name });
          toast("Profile updated");
          onClose();
        }}
      >
        <div className="acct-photo">
          {form.photo ? (
            <img className="avatar profile" src={form.photo} alt="" />
          ) : (
            <Avatar index={0} name={form.name} size="profile" />
          )}
          <div className="acct-photo-actions">
            <Button
              secondary
              icon={Camera}
              onClick={() => fileRef.current?.click()}
            >
              Change photo
            </Button>
            {form.photo && (
              <Button
                quiet
                icon={RotateCcw}
                onClick={() => setForm((f) => ({ ...f, photo: null }))}
              >
                Use original
              </Button>
            )}
            {photoError && (
              <p className="acct-photo-error" role="alert">
                {photoError}
              </p>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              pickPhoto(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </div>
        <div className="acct-fields">
          {rmFields.map((f) => (
            <label key={f.key} className={f.wide ? "is-wide" : ""}>
              <span>{f.label}</span>
              <input
                type={f.type ?? "text"}
                value={form[f.key]}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, [f.key]: e.target.value }))
                }
                required={f.key === "name"}
              />
            </label>
          ))}
        </div>
        <div className="modal-actions acct-actions">
          <Button secondary onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" icon={Check}>
            Save changes
          </Button>
        </div>
      </form>
    </Modal>
  );
}
function Review() {
  const [selectedFrame, setSelectedFrame] = useState(0);
  const [query, setQuery] = useState("");
  const [view, setView] = useState("map");
  const [showText, setShowText] = useState(false);
  const f = frames[selectedFrame];
  const filtered = f.texts.filter((t) =>
    t.text.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <PageTitle
        eyebrow="Design review · Source-to-screen map"
        title="Every frame, accounted for"
        description="12 source frames. 853 text layers. Original values preserved."
      >
        <Button
          secondary
          icon={Download}
          onClick={() => {
            const a = document.createElement("a");
            a.href = URL.createObjectURL(
              new Blob([JSON.stringify(frames, null, 2)], {
                type: "application/json",
              }),
            );
            a.download = "contractorbhai-source-frames.json";
            a.click();
            URL.revokeObjectURL(a.href);
          }}
        >
          Export source inventory
        </Button>
      </PageTitle>
      <div className="review-summary">
        <div>
          <strong>12 / 12</strong>
          <span>Source frames mapped</span>
        </div>
        <div>
          <strong>853</strong>
          <span>Original text layers</span>
        </div>
        <div>
          <strong>173</strong>
          <span>Images in original file</span>
        </div>
        <div>
          <strong>0</strong>
          <span>Edits to original .fig</span>
        </div>
      </div>
      <div className="inline-notice">
        <FileText size={18} />
        <p>
          Original values remain unchanged, including source inconsistencies.
          Dashboard totals (50 / 279), “31 Nov 2025”, “Redeemed Gifts (4)”, and
          the 57-recipient confirmation are flagged in the handoff.
        </p>
      </div>
      <div className="review-layout">
        <div className="frame-list" aria-label="Source frames">
          {frames.map((f, i) => (
            <button
              key={f.id}
              className={selectedFrame === i ? "selected" : ""}
              onClick={() => {
                setSelectedFrame(i);
                setQuery("");
              }}
            >
              <span>{String(i + 1).padStart(2, "0")}</span>
              <div>
                <strong>{f.name}</strong>
                <small>
                  {f.id} · {f.texts.length} text layers
                </small>
              </div>
              <ChevronRight size={16} />
            </button>
          ))}
        </div>
        <Panel>
          <div className="frame-detail-title">
            <div>
              <Tag green>Mapped</Tag>
              <h2>{f.name}</h2>
              <p>
                Source frame {f.id} · {f.size.x} × {f.size.y}
              </p>
            </div>
            <Button
              icon={ArrowUpRight}
              onClick={() => go(frameRoutes[selectedFrame])}
            >
              Open redesign
            </Button>
          </div>
          <div className="segmented review-tabs">
            <button
              className={view === "map" ? "selected" : ""}
              onClick={() => setView("map")}
            >
              Source frame
            </button>
            <button
              className={view === "text" ? "selected" : ""}
              onClick={() => setView("text")}
            >
              Original text · {f.texts.length}
            </button>
          </div>
          {view === "map" ? (
            <div className="source-frame-preview">
              <img
                src={`/reference/${String(f.index).padStart(2, "0")}-${f.id.replace(":", "-")}.webp`}
                alt={`Reconstructed source frame: ${f.name}`}
              />
              <p>
                Reconstructed from original Figma layers; font rendering may
                differ.
              </p>
            </div>
          ) : (
            <div className="source-text-view">
              <SearchInput
                value={query}
                setValue={setQuery}
                placeholder="Search original text"
                label="Search original text"
              />
              <div className="source-text-list">
                {filtered.map((t) => (
                  <div key={t.id}>
                    <span>
                      {t.id}
                      {!t.visible ? " · hidden" : ""}
                    </span>
                    <p>{t.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Panel>
      </div>
    </>
  );
}

export default App;
