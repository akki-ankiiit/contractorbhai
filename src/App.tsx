import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  Building2,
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
} from "lucide-react";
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
} from "./domain";
import type { MessageDraft, DemoDelivery } from "./domain";
import frames from "./source-frames.json";
import "./styles.css";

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
  length: "Mid",
  language: "English",
  type: "General",
  personal: {},
};
type Workspace = {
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
  icon?: LucideIcon;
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
  index?: number;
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
function Modal({
  title,
  children,
  onClose,
  wide = false,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
  wide?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      className={`modal ${wide ? "wide" : ""}`}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-head">
        <h2>{title}</h2>
        <IconButton icon={X} label="Close dialog" onClick={onClose} />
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
  placeholder = "Search contractors",
  label = "Search contractors",
}: {
  value: string;
  setValue: (v: string) => void;
  placeholder?: string;
  label?: string;
}) {
  return (
    <label className="search-field">
      <Search size={18} />
      <input
        aria-label={label}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        type="search"
        enterKeyHint="search"
      />
      {value && (
        <button aria-label="Clear search" onClick={() => setValue("")}>
          <X size={16} />
        </button>
      )}
    </label>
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
      <Heart
        size={18}
        fill={favorites.includes(id) ? "currentColor" : "none"}
      />
    </button>
  );
}
const navigation = [
  { path: "/overview", label: "Overview", icon: Home },
  { path: "/contractors", label: "Contractors", icon: Users },
  { path: "/reminders", label: "Reminders", icon: CalendarDays },
  { path: "/assistant", label: "AI", icon: Sparkles },
  { path: "/favorites", label: "Favorites", icon: Heart },
];

function App() {
  const route = useRoute();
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
    window.scrollTo(0, 0);
    setMobileMore(false);
    document.title = `${route.path.includes("contractor/") ? "Contractor profile" : ["/compose", "/recipients", "/success"].includes(route.path) ? "Messages" : route.path === "/account" ? "Your profile" : navigation.find((n) => route.path === n.path)?.label || "Design review"} · ContractorBhai`;
    document.getElementById("main")?.focus({ preventScroll: true });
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
      : navigation.find((n) => n.path === route.path)?.label || "Design review";
  return (
    <Ctx.Provider
      value={{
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
      <div className="app-shell">
        <aside className="sidebar">
          <a className="brand" href="#/overview">
            <span className="brand-mark">
              <Building2 size={22} />
            </span>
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
            <div className="field-note">
              <span className="field-line" />
              <p>
                Better relationships.
                <br />
                <strong>Stronger foundations.</strong>
              </p>
            </div>
            <a
              className={`nav-item ${route.path === "/review" ? "active" : ""}`}
              href="#/review"
            >
              <Layers size={18} />
              <span>Design review</span>
              <span className="review-count">12</span>
            </a>
            <a
              className={`account ${route.path === "/account" ? "active" : ""}`}
              href="#/account"
            >
              <Avatar index={0} name="Natwar" size="small" />
              <div>
                <strong>Natwar</strong>
                <small>Regional Manager</small>
              </div>
              <ChevronDown size={16} />
            </a>
          </div>
        </aside>
        <div className="main-shell">
          <header className="topbar">
            <div className="breadcrumb">
              <span>Workspace</span>
              <ChevronRight size={14} />
              <strong>{current}</strong>
            </div>
            <a className="mobile-brand" href="#/overview">
              <Building2 size={20} />
              ContractorBhai
            </a>
            <div className="topbar-actions">
              <button
                className="global-search"
                aria-label="Search workspace"
                onClick={() => setSearchOpen(true)}
              >
                <Search size={17} />
                <span>Search workspace</span>
                <kbd>⌘ K</kbd>
              </button>
              <span className="prototype-tag">Interactive prototype</span>
              <IconButton
                icon={Bell}
                label="Open reminders"
                onClick={() => go("/reminders")}
              />
              <a className="top-avatar" href="#/account">
                <Avatar index={0} name="Natwar" size="small" />
              </a>
            </div>
          </header>
          <main
            id="main"
            className={`main-content ${route.path === "/review" ? "review-content" : ""}`}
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
            ) : route.path === "/assistant" ? (
              <Assistant />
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
          {navigation.slice(0, 3).map((n) => (
            <a
              key={n.path}
              href={`#${n.path}`}
              className={route.path === n.path ? "active" : ""}
            >
              <n.icon size={21} />
              <span>{n.label === "Overview" ? "Home" : n.label}</span>
            </a>
          ))}
          <a
            href="#/favorites"
            className={route.path === "/favorites" ? "active" : ""}
          >
            <Heart size={21} />
            <span>Favorites</span>
          </a>
          <button onClick={() => setMobileMore(true)}>
            <MoreHorizontal size={22} />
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
            onClose={() => {
              setSearchOpen(false);
              setQuery("");
            }}
          >
            <div className="modal-body">
              <SearchInput value={query} setValue={setQuery} />
              <div className="search-results">
                {[
                  ...contractors,
                  ...recipients.filter(
                    (r) => !contractors.some((c) => c.id === r.id),
                  ),
                ]
                  .filter((c) =>
                    `${c.name} ${c.place}`
                      .toLowerCase()
                      .includes(query.toLowerCase()),
                  )
                  .map((c) => (
                    <button
                      className="person-result"
                      key={c.id}
                      onClick={() => {
                        go(`/contractor/${c.id}`);
                        setSearchOpen(false);
                        setQuery("");
                      }}
                    >
                      <Avatar index={c.image} name={c.name} />
                      <span>
                        <strong>{titleCase(c.name)}</strong>
                        <small>{c.place}</small>
                      </span>
                      <ArrowUpRight size={17} />
                    </button>
                  ))}
              </div>
            </div>
          </Modal>
        )}
        {mobileMore && (
          <Modal title="Your workspace" onClose={() => setMobileMore(false)}>
            <div className="modal-body mobile-menu">
              <a href="#/assistant">
                <Sparkles />
                AI · Message assistant
                <ChevronRight />
              </a>
              <a href="#/account">
                <UserRound />
                Profile
                <ChevronRight />
              </a>
              <a href="#/review">
                <Layers />
                Design review · 12 frames
                <ChevronRight />
              </a>
              <p className="hint">
                Interactive prototype. Message delivery is simulated.
              </p>
            </div>
          </Modal>
        )}
      </div>
    </Ctx.Provider>
  );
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
        <FavoriteButton id={c.id} />
      </div>
      <div className="contractor-tags">
        <Tag green>{c.grade}</Tag>
        <Tag>Elite</Tag>
        <span>{c.regional}</span>
        <span className="score">{c.score}%</span>
      </div>
      <div className="consumption">
        <div>
          <span>Utilization</span>
          <strong>84%</strong>
        </div>
        <div className="progress">
          <span style={{ width: "84%" }} />
        </div>
        <div className="consumption-values">
          <span>
            <strong>₹23.7L</strong> of ₹27.8L
          </span>
          <span>GREY consumption</span>
        </div>
      </div>
      <div className="contractor-meta">
        <div>
          <span>Loyalty intent</span>
          <strong>
            <span className="mini-dot" />5 · Deep Love
          </strong>
        </div>
        <div>
          <span>Output</span>
          <strong>{c.output}</strong>
        </div>
      </div>
      <div className="contractor-footer">
        <span>
          <Clock size={13} />
          Last meeting · {c.meeting}
        </span>
        <button
          onClick={() => go(`/contractor/${c.id}`)}
          aria-label={`Open ${titleCase(c.name)} profile`}
        >
          <ArrowUpRight size={18} />
        </button>
      </div>
      <span className="sr-only">Premium Regional</span>
    </article>
  );
}
function Overview() {
  const [query, setQuery] = useState("");
  const list = contractors
    .slice(0, 4)
    .filter((c) =>
      `${c.name} ${c.place}`.toLowerCase().includes(query.toLowerCase()),
    );
  return (
    <>
      <PageTitle
        eyebrow="Regional Manager · North Zone"
        title="Every relationship matters"
        description="Track contractor growth, loyalty, and utilization."
      >
        <Button icon={CalendarDays} secondary onClick={() => go("/reminders")}>
          View reminders
        </Button>
      </PageTitle>
      <div className="overview-grid">
        <div className="overview-main">
          <div className="stats-row">
            <div className="stat">
              <span>
                Total contractors <Users size={17} />
              </span>
              <strong>50</strong>
              <small>
                <TrendingUp size={14} />
                +4.2% <span>this month</span>
              </small>
            </div>
            <div className="stat">
              <span>
                Active contractors <ShieldCheck size={17} />
              </span>
              <strong>279</strong>
              <small>
                <TrendingUp size={14} />
                +12 <span>this week</span>
              </small>
            </div>
          </div>
          <div className="section-heading">
            <div>
              <h2>
                Your contractors <span className="inline-count">04</span>
              </h2>
              <p>A closer look at the people you work with</p>
            </div>
            <button className="text-button" onClick={() => go("/contractors")}>
              See all
              <ArrowRight size={16} />
            </button>
          </div>
          <div className="list-tools">
            <SearchInput value={query} setValue={setQuery} />
            <span className="filter-label">
              <SlidersHorizontal size={16} />
              All relationships
            </span>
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
          <a className="profile-shortcut" href="#/contractor/mukesh">
            <span className="shortcut-icon">
              <BookOpen size={20} />
            </span>
            <span>
              <strong>Know the person behind the work</strong>
              <small>
                Explore Mukesh Kumawat’s complete contractor profile
              </small>
            </span>
            <ArrowUpRight size={20} />
          </a>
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
            <button className="text-button" onClick={() => go("/assistant")}>
              Open message assistant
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
        eyebrow="Your network"
        title={favoritesOnly ? "Favorites" : "Contractors"}
        description={
          favoritesOnly
            ? "Keep the relationships you want close at hand."
            : "Business context and relationship details, together."
        }
      />
      <div className="directory-toolbar">
        <SearchInput value={query} setValue={setQuery} />
        <span>{list.length} profiles</span>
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
          icon={favoritesOnly ? Heart : Search}
          title={
            favoritesOnly
              ? "Your favorite relationships, here"
              : "No matching contractors"
          }
          description={
            favoritesOnly
              ? "Tap the heart on a contractor card to keep their profile here."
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
function FieldSection({ section: s }: { section: Section }) {
  return (
    <Panel
      title={s.title}
      meta={s.subtitle && <span className="hint">{s.subtitle}</span>}
      className="field-section"
    >
      <dl className="field-grid">
        {s.fields.map((f, i) => (
          <div
            key={i}
            className={`field ${f.note || f.images ? "full-field" : ""}`}
          >
            <dt>{f.label}</dt>
            <dd>
              {f.value || <span className="not-specified">Not specified</span>}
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
        ))}
      </dl>
    </Panel>
  );
}
function ContractorProfile({ id, tab }: { id: string; tab: string }) {
  const { toast } = useWorkspace();
  const person =
    contractors.find((c) => c.id === id) || recipients.find((c) => c.id === id);
  const [contact, setContact] = useState(false);
  const [pdf, setPdf] = useState(false);
  if (!person)
    return (
      <Empty
        title="Profile unavailable"
        description="This record is not included in the supplied app."
      />
    );
  const full = id === "mukesh";
  const tabs = full
    ? ["Overview", "Business", "Personal", "Gifts", "Family", "Events"]
    : ["Overview"];
  return (
    <>
      <button className="back-link" onClick={() => go("/contractors")}>
        <ArrowLeft size={16} />
        All contractors
      </button>
      <div className="profile-heading">
        <Avatar index={person.image} name={person.name} size="profile" />
        <div className="profile-heading-text">
          <div className="profile-overline">
            <Tag green>{person.grade || "Contractor"}</Tag>
            {person.score && <Tag>{person.score}%</Tag>}
            <Tag>Elite</Tag>
            {full && <Tag>Highly Reliable</Tag>}
          </div>
          <h1>{titleCase(person.name)}</h1>
          <p>
            <MapPin size={15} />
            {person.place}
            <span className="divider-dot" />
            {person.regional || "Contractor"}
          </p>
        </div>
        <div className="profile-actions">
          <FavoriteButton id={id} />
          <Button secondary icon={Phone} onClick={() => setContact(true)}>
            Call contractor
          </Button>
          <Button icon={MessageCircle} onClick={() => setContact(true)}>
            WhatsApp
          </Button>
        </div>
      </div>
      {full && (
        <div className="profile-updated">
          <ShieldCheck size={14} />
          Last Updated : 20 May 2026<span>Profile · Premium Regional</span>
        </div>
      )}
      <div
        className="profile-tabs"
        role="tablist"
        aria-label="Profile sections"
        onKeyDown={(e) => {
          if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
            e.preventDefault();
            const i = tabs.findIndex((t) => t.toLowerCase() === tab);
            const n =
              e.key === "Home"
                ? 0
                : e.key === "End"
                  ? tabs.length - 1
                  : (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) %
                    tabs.length;
            go(`/contractor/${id}?tab=${tabs[n].toLowerCase()}`);
            (e.currentTarget.children[n] as HTMLElement).focus();
          }
        }}
      >
        {tabs.map((t) => (
          <button
            role="tab"
            aria-selected={tab === t.toLowerCase()}
            className={tab === t.toLowerCase() ? "active" : ""}
            key={t}
            onClick={() => go(`/contractor/${id}?tab=${t.toLowerCase()}`)}
          >
            {t}
          </button>
        ))}
      </div>
      {!full ? (
        <>
          <div className="profile-summary-grid">
            <Panel title="Business snapshot">
              <MiniStats
                items={[
                  ["Utilization", "84%"],
                  ["GREY consumption", "₹27.8L"],
                  ["Sales with us", "₹23.7L"],
                  ["Output", person.output || "Not specified"],
                ]}
              />
              <div className="profile-progress">
                <div className="progress">
                  <span style={{ width: "84%" }} />
                </div>
              </div>
            </Panel>
            <Panel title="Relationship">
              <MiniStats
                items={[
                  ["Loyalty Intent", "5 · Deep Love"],
                  ["Last meeting", person.meeting || "Not specified"],
                  ["Profile score", `${person.score || "—"}%`],
                  ["Segment", "Premium Regional"],
                ]}
              />
            </Panel>
          </div>
          <div className="inline-notice">
            <FileText size={18} />
            <p>
              The supplied screens include summary details for this contractor.
              Mukesh Kumawat’s profile contains the complete set of profile
              sections.
            </p>
            <Button quiet onClick={() => go("/contractor/mukesh")}>
              Open full profile
            </Button>
          </div>
        </>
      ) : (
        <>
          {tab === "overview" && (
            <>
              <div className="profile-summary-grid">
                <Panel
                  title="A relationship worth building"
                  meta={<Tag green>Deep Love</Tag>}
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
                      <div className="journey-stop" key={j.stage}>
                        <span
                          className={`journey-dot ${i === journey.length - 1 ? "current" : ""}`}
                        >
                          <Check size={11} />
                        </span>
                        <strong>{j.stage}</strong>
                        <span>{j.date}</span>
                        <small>{j.days} days</small>
                        {j.detail && <p>{j.detail}</p>}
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
                <Panel title="Business at a glance">
                  <MiniStats
                    items={[
                      ["Utilization", "84%"],
                      ["GREY consumption", "₹27.8L"],
                      ["Sales with us", "₹23.7L"],
                      ["Output", "20L (8m)"],
                    ]}
                  />
                  <button
                    className="text-button panel-bottom-link"
                    onClick={() => go("/contractor/mukesh?tab=business")}
                  >
                    Explore sales and investment
                    <ArrowRight size={16} />
                  </button>
                </Panel>
                <Panel title="The person behind the profile">
                  <MiniStats
                    items={[
                      ["Origin", "Ajmer (Rajasthan)"],
                      ["Age", "48 Yrs"],
                      ["Date of birth", "12 Jan 1978"],
                      ["Relationship Type", "Dealmaking"],
                    ]}
                  />
                  <button
                    className="text-button panel-bottom-link"
                    onClick={() => go("/contractor/mukesh?tab=personal")}
                  >
                    Explore personal details
                    <ArrowRight size={16} />
                  </button>
                </Panel>
              </div>
              <FieldSection section={profileSections[0]} />
              <FieldSection section={profileSections[1]} />
            </>
          )}
          {tab === "business" && <Business />}
          {tab === "personal" && (
            <>
              <div className="section-intro">
                <h2>Personal details</h2>
                <p>
                  Interests, preferences, and context from the contractor
                  profile
                </p>
              </div>
              <div className="inline-notice compact">
                <ShieldCheck size={17} />
                <p>Personal information · visible in this private workspace</p>
              </div>
              {profileSections
                .filter((s) =>
                  ["media", "body", "travel", "others"].includes(s.id),
                )
                .map((s) => (
                  <FieldSection key={s.id} section={s} />
                ))}
              <Panel title="Health document">
                <p className="description">
                  Original document image supplied with the profile
                </p>
                <Button secondary icon={FileText} onClick={() => setPdf(true)}>
                  View PDF
                </Button>
              </Panel>
            </>
          )}
          {tab === "gifts" && (
            <>
              <div className="section-intro">
                <h2>Gift preferences</h2>
                <p>All 12 preferences, with the original points and progress</p>
              </div>
              <div className="gift-grid">
                {gifts.map((g) => (
                  <article className="gift-card" key={g[0]}>
                    <div className="gift-image">
                      <img src={asset(g[3])} alt={g[0]} loading="lazy" />
                    </div>
                    <h3>{g[0]}</h3>
                    <div className="gift-details">
                      <span>{g[1]}</span>
                      <strong>{g[2]}</strong>
                    </div>
                    <div className="progress">
                      <span style={{ width: g[2] }} />
                    </div>
                  </article>
                ))}
              </div>
              <Panel title="Redeemed Gifts (4)">
                <div className="redeemed-list">
                  {redeemed.map((g) => (
                    <div key={g.name} className="redeemed">
                      <img src={asset(g.image)} alt="" />
                      <div>
                        <strong>{g.name}</strong>
                        <p>{g.reason}</p>
                      </div>
                      <time>{g.date}</time>
                    </div>
                  ))}
                </div>
              </Panel>
            </>
          )}
          {tab === "family" && (
            <FieldSection
              section={profileSections.find((s) => s.id === "family")!}
            />
          )}
          {tab === "events" && (
            <>
              <div className="section-intro">
                <h2>Events attended</h2>
                <p>Shared moments across the relationship</p>
              </div>
              <div className="event-grid">
                {attended.map((e) => (
                  <article className="attended-card" key={e.name}>
                    <img src={asset(e.image)} alt={e.name} loading="lazy" />
                    <div>
                      <time>{e.date}</time>
                      <h3>{e.name}</h3>
                      <p>
                        <MapPin size={14} />
                        {e.location}
                      </p>
                      {e.note && <p className="event-note">{e.note}</p>}
                    </div>
                  </article>
                ))}
              </div>
              <Panel title="Awards & achievements">
                <div className="award-row">
                  <Star />
                  <div>
                    <strong>Contractor of the Year</strong>
                    <span>Jan 2025</span>
                  </div>
                </div>
                <div className="award-row">
                  <Star />
                  <div>
                    <strong>Kamdhenu Dhurandhar</strong>
                    <span>Mar 2026</span>
                  </div>
                </div>
                <div className="field-images award-images">
                  <img src={asset(74)} alt="Contractor of the Year award" />
                  <img src={asset(75)} alt="Kamdhenu Dhurandhar award" />
                </div>
              </Panel>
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
      )}
      {contact && (
        <ContactModal person={person} onClose={() => setContact(false)} />
      )}{" "}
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
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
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
          <div className="investment-bars">
            {[
              ["sampling/trial", "0.1L", 8],
              ["1st order", "0.4L", 33],
              ["love stage", "0.7L", 58],
              ["deep love", "1.2L", 100],
            ].map(([l, v, h], i) => (
              <div key={String(l)}>
                <strong>{v}</strong>
                <span
                  style={{
                    height: `${Number(h) + 12}px`,
                    background:
                      i === 3 ? "var(--green)" : "var(--green-" + (i + 1) + ")",
                  }}
                />
                <small>{l}</small>
              </div>
            ))}
          </div>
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
      <Panel title="Sales with us" meta={<Tag green>Steady Growth</Tag>}>
        <MiniStats
          items={[
            ["Total Sites Worked", "11"],
            ["Average Quarterly (Last 4)", "₹12L"],
            ["Average Monthly (Last 6)", "₹4L"],
            ["Active Type", "Steady Growth"],
          ]}
        />
        <div className="sales-periods">
          {[
            "Monthly (Quarter)",
            "Monthly (Year)",
            "Monthly (till date)",
            "Quarterly (till date)",
            "Quarterly (Year)",
          ].map((p) => (
            <button
              className={period === p ? "selected" : ""}
              onClick={() => setPeriod(p)}
              key={p}
            >
              {p}
            </button>
          ))}
        </div>
        {period === "Monthly (Quarter)" ? (
          <>
            <div
              className="sales-chart"
              role="img"
              aria-label="Sales chart: February 2L of 5L, 40 percent; March 3L of 4L, 75 percent; April 5L, 100 percent; May 2L, 100 percent, 12 days"
            >
              <div className="chart-axis">
                <span>5L</span>
                <span>3L</span>
                <span>0</span>
              </div>
              {[
                ["Feb", "2L", "5L", "40%", 40],
                ["March", "3L", "4L", "75%", 60],
                ["April", "5L", "5L", "100%", 100],
                ["May", "2L", "2L", "100%", 40],
              ].map(([m, v, t, p, h]) => (
                <div className="sales-column" key={String(m)}>
                  <div className="bar-space">
                    <span
                      className="target-bar"
                      style={{ height: `${parseInt(String(t)) * 20}%` }}
                    >
                      <small>{t}</small>
                    </span>
                    <span className="actual-bar" style={{ height: `${h}%` }}>
                      <strong>{v}</strong>
                    </span>
                  </div>
                  <span>{m}</span>
                  <small>
                    {p}
                    {m === "May" ? " · 12 days" : ""}
                  </small>
                </div>
              ))}
            </div>
            <div className="chart-legend">
              <span>
                <i />
                Sales with us
              </span>
              <span>
                <i />
                Source comparison
              </span>
            </div>
          </>
        ) : (
          <div className="unavailable-chart">
            <ClipboardList size={24} />
            <h3>{period}</h3>
            <p>
              This view is present in the source controls, but its chart data is
              not included. The supplied monthly chart remains available.
            </p>
            <Button secondary onClick={() => setPeriod("Monthly (Quarter)")}>
              Show available data
            </Button>
          </div>
        )}
      </Panel>
      <FieldSection
        section={profileSections.find((s) => s.id === "quality")!}
      />
    </>
  );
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
    <div className="calendar">
      <div className="calendar-title">
        <strong>
          {new Date(month.year, month.month).toLocaleDateString("en-IN", {
            month: "long",
            year: "numeric",
          })}
        </strong>
        <span>
          <IconButton
            icon={ChevronLeft}
            label="Previous month"
            onClick={() => step(-1)}
          />
          <IconButton
            icon={ChevronRight}
            label="Next month"
            onClick={() => step(1)}
          />
        </span>
      </div>
      <div className="calendar-grid">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
          <span className="weekday" key={d}>
            {d}
          </span>
        ))}
        {days.map((d, i) => (
          <button
            key={i}
            aria-label={`${d.day} ${new Date(d.year, d.month).toLocaleDateString("en-IN", { month: "long", year: "numeric" })}`}
            aria-pressed={d.inMonth && selected === d.day}
            className={`${!d.inMonth ? "outside" : ""} ${selected === d.day && d.inMonth ? "selected" : ""}`}
            onClick={() => {
              setMonth({ year: d.year, month: d.month });
              setSelected(d.day);
            }}
          >
            {d.day}
            {d.inMonth && d.day === 2 && [5, 10].includes(d.month) && <i />}
          </button>
        ))}
      </div>
      <div className="calendar-legend">
        <span>
          <i className="birthday-dot" />
          Birthday
        </span>
        <span>
          <i className="anniversary-dot" />
          Anniversary
        </span>
        <span>
          <i className="child-dot" />
          Child’s Birthday
        </span>
      </div>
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
  return (
    <>
      <PageTitle
        eyebrow="A reason to reconnect"
        title="Reminders"
        description="Be there for the moments that matter."
      />
      <div className="reminder-tabs">
        <div className="segmented">
          <button
            className={!festival ? "selected" : ""}
            onClick={() => go("/reminders?tab=birthdays")}
          >
            Birthdays & anniversaries
          </button>
          <button
            className={festival ? "selected" : ""}
            onClick={() => go("/reminders?tab=festivals")}
          >
            Festivals
          </button>
        </div>
        <Button
          secondary
          icon={CalendarDays}
          className="calendar-toggle"
          onClick={() => setShowCalendar(!showCalendar)}
        >
          Calendar
        </Button>
      </div>
      <div className="reminders-layout">
        <section>
          <div className="section-heading">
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
                    : "Today · 04 events"
                  : "No occasions recorded for this day"}
              </p>
            </div>
            <Tag>{festival ? "Festivals" : "Birthdays"}</Tag>
          </div>
          {hasEvents ? (
            festival ? (
              <div className="festival-reminder">
                <div className="festival-art">
                  <img src={asset(77)} alt="Diwali festival greeting" />
                </div>
                <div>
                  <Tag green>Festival</Tag>
                  <h2>Diwali</h2>
                  <p>Biggest Hindu Festival · 2 Nov</p>
                  <Button
                    icon={MessageCircle}
                    onClick={() => go("/compose?kind=festival")}
                  >
                    Create bulk message
                  </Button>
                  <span className="sr-only">Send Bulk Message</span>
                </div>
              </div>
            ) : (
              <div className="reminder-list">
                {events.map((e, i) => (
                  <article className="reminder-card" key={e.name}>
                    <span
                      className={`event-type-icon ${i === 0 ? "rose" : ""}`}
                    >
                      {i === 0 ? (
                        <Heart size={22} />
                      ) : i === 3 ? (
                        <Gift size={22} />
                      ) : (
                        <Cake size={22} />
                      )}
                    </span>
                    <div className="reminder-person">
                      <h3>{titleCase(e.name)}</h3>
                      <p>
                        {e.type} · {e.date}
                      </p>
                      <span>
                        {i === 0
                          ? "A shared milestone"
                          : i === 3
                            ? "A little birthday thought"
                            : "A good day to reach out"}
                      </span>
                    </div>
                    <Button
                      secondary
                      icon={MessageCircle}
                      onClick={() => {
                        setBirthdayName(e.name);
                        setDraft((d) => ({
                          ...initialDraft,
                          personal: d.personal,
                          text:
                            e.name === "RAJIV BHAIYA"
                              ? birthdayText
                              : e.name.includes("&")
                                ? `Namaste ${titleCase(e.name)},\nWishing you both a very happy anniversary. May the year ahead bring good health and many shared achievements.`
                                : birthdayText.replace(
                                    "Rajiv",
                                    titleCase(e.name)
                                      .split(" ")[0]
                                      .replace(/[“”]/g, ""),
                                  ),
                        }));
                        go("/compose?kind=birthday");
                      }}
                    >
                      Send message
                    </Button>
                  </article>
                ))}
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
          <div className="reminder-footnote">
            <Heart size={16} />
            Small moments make lasting relationships
          </div>
        </section>
        <aside className={showCalendar ? "show-calendar" : ""}>
          <Panel>
            <Calendar
              month={month}
              setMonth={setMonth}
              selected={selected}
              setSelected={setSelected}
            />
          </Panel>
          <div className="quiet-note">
            <Clock size={20} />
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

function Steps({ active }: { active: number }) {
  return (
    <div className="message-steps" aria-label="Message progress">
      {["Compose", "Recipients", "Review"].map((s, i) => (
        <span key={s} className={i <= active ? "active" : ""}>
          <i>{i < active ? <Check size={13} /> : i + 1}</i>
          {s}
          {i < 2 && <ChevronRight size={16} />}
        </span>
      ))}
    </div>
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
    <fieldset className="choice">
      <legend>{label}</legend>
      <div>
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={value === o}
            className={value === o ? "selected" : ""}
            onClick={() => onChange(o)}
          >
            {o}
            {value === o && <Check size={13} />}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
function TemplateImage({
  kind,
  index,
  name,
}: {
  kind: "birthday" | "festival";
  index: number;
  name: string;
}) {
  const templateIndex =
    kind === "festival" ? [84, 85, 86, 87][index] : [78, 81, 82, 83][index];
  const photo = recipients.find((p) => p.name === name)?.image;
  if (kind === "birthday" && index === 0)
    return (
      <div className="birthday-art">
        <span>KAMDHENU</span>
        <small>AdhesivE · WISHES YOU</small>
        <p>
          Happy
          <br />
          {name.includes("&") ? "anniversary" : "birthday"}
        </p>
        {photo !== undefined ? (
          <img src={asset(photo)} alt="" />
        ) : (
          <span className="art-initials">
            {name
              .replace(/[“”]/g, "")
              .split(/\s|&/)
              .filter(Boolean)
              .slice(0, 2)
              .map((s) => s[0])
              .join("")}
          </span>
        )}
        <strong>{titleCase(name)}</strong>
        <small>
          A year of good health
          <br />
          and shared achievements
        </small>
      </div>
    );
  return (
    <img
      className="template-art"
      src={asset(templateIndex)}
      alt={`${kind === "birthday" ? "Birthday" : "Diwali"} template ${index + 1}`}
    />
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
  return (
    <div className={`message-preview ${compact ? "compact-preview" : ""}`}>
      <div className="preview-label">
        <MessageCircle size={16} />
        WhatsApp preview<span>Preview only</span>
      </div>
      <div className="chat-paper">
        <div className="chat-bubble">
          <TemplateImage kind={draft.kind} index={draft.template} name={name} />
          <p>{draft.text}</p>
          <small>
            10:42 AM <CheckCheck size={14} />
          </small>
        </div>
      </div>
    </div>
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
  const [previousText, setPreviousText] = useState("");
  const [showOriginal, setShowOriginal] = useState(false);
  useEffect(() => {
    if (source) {
      writeStored("draft-before-source", draft);
      setBirthdayName("RAJIV BHAIYA");
      setDraft({
        ...initialDraft,
        kind,
        text: birthday ? birthdayText : festivalText,
      });
      return;
    }
    if (draft.kind !== kind)
      setDraft(
        readStored<MessageDraft>("draft:" + kind, {
          ...initialDraft,
          kind,
          text: birthday ? birthdayText : festivalText,
          personal: draft.personal,
        }),
      );
  }, [kind, source]);
  const current =
    draft.kind === kind
      ? draft
      : { ...draft, kind, text: birthday ? birthdayText : festivalText };
  const update = (patch: Partial<MessageDraft>) =>
    setDraft((d) => ({ ...d, ...patch }));
  const setChoice = (
    field: "tone" | "length" | "language" | "type",
    value: string,
  ) => {
    setPreviousText(current.text);
    const text =
      value === current[field]
        ? current.text
        : variantMessage(kind, { ...current, [field]: value }, birthdayName);
    update({ [field]: value, text });
  };
  return (
    <>
      <button
        className="back-link"
        onClick={() =>
          go(`/reminders?tab=${birthday ? "birthdays" : "festivals"}`)
        }
      >
        <ArrowLeft size={16} />
        Reminders
      </button>
      <PageTitle
        title={
          birthday
            ? anniversary
              ? "A shared milestone, remembered"
              : "A birthday worth remembering"
            : "A thoughtful festival greeting"
        }
        description={
          birthday
            ? `Create a personal message for ${titleCase(birthdayName)}`
            : "Create your Diwali message, then choose who receives it."
        }
      />
      <Steps active={0} />
      <div className="composer-layout">
        <div className="composer-settings">
          <Panel title={birthday ? "Recipient" : "Festival"}>
            <div className="composer-recipient">
              <span className="event-type-icon">
                {birthday ? <Cake size={22} /> : <Gift size={22} />}
              </span>
              <div>
                <strong>{birthday ? titleCase(birthdayName) : "Diwali"}</strong>
                <span>
                  {birthday
                    ? `${anniversary ? "Anniversary" : "Birthday"} · 2 Jun`
                    : "Biggest Hindu Festival · 2 Nov"}
                </span>
              </div>
              <Tag green>{birthday ? "One-to-one" : "Bulk message"}</Tag>
            </div>
          </Panel>
          <Panel title="Make it feel like you">
            <Choice
              label="Choose template"
              options={["1", "2", "3", "4"]}
              value={String(current.template + 1)}
              onChange={(v) => update({ template: Number(v) - 1 })}
            />
            <div className="template-choices">
              {[0, 1, 2, 3].map((i) => (
                <button
                  key={i}
                  className={current.template === i ? "selected" : ""}
                  aria-label={`Select template ${i + 1}`}
                  aria-pressed={current.template === i}
                  onClick={() => update({ template: i })}
                >
                  <TemplateImage kind={kind} index={i} name={birthdayName} />
                  <span>
                    Template {i + 1}
                    {current.template === i && <CheckCircle2 size={15} />}
                  </span>
                </button>
              ))}
            </div>
            <Choice
              label="Select language"
              options={["English", "हिंदी", "Hinglish", "मराठी", "मराठी · 2"]}
              value={current.language}
              onChange={(v) => setChoice("language", v)}
            />
            <div className="choice-pair">
              <Choice
                label="Choose tone"
                options={["Formal", "Friendly", "Quirky"]}
                value={current.tone}
                onChange={(v) => setChoice("tone", v)}
              />
              <Choice
                label="Size"
                options={["Short", "Mid", "Long"]}
                value={current.length}
                onChange={(v) => setChoice("length", v)}
              />
            </div>
            <Choice
              label="Message type"
              options={[
                "General",
                "Personalised - 1",
                "Personalised - 2",
                "Personalised - 2 · alternate",
              ]}
              value={current.type}
              onChange={(v) => setChoice("type", v)}
            />
            <label className="message-label" htmlFor="message-text">
              Message text<span>{current.text.length} characters</span>
            </label>
            <textarea
              id="message-text"
              rows={8}
              value={current.text}
              onChange={(e) => update({ text: e.target.value })}
            />
            <div className="message-edit-note">
              <span>
                <ShieldCheck size={14} />
                Review and edit before sending
              </span>
              <div className="draft-text-actions">
                {previousText && (
                  <button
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
                  className="text-button"
                  onClick={() => {
                    setPreviousText(current.text);
                    update({ text: birthday ? birthdayText : festivalText });
                  }}
                >
                  Reset text
                </button>
              </div>
            </div>
          </Panel>
          <div className="composer-action">
            <span>Messages are simulated in this prototype</span>
            <Button
              disabled={!current.text.trim()}
              icon={birthday ? Eye : ArrowRight}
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
        <aside className="preview-column">
          <div className="preview-column-title">
            <h2>Preview message</h2>
            <button
              className="text-button"
              onClick={() => setShowOriginal(true)}
            >
              Original artwork
              <ArrowUpRight size={14} />
            </button>
          </div>
          <MessagePreview draft={current} name={birthdayName} />
          <p className="preview-hint">
            Your message, exactly as it will be reviewed
          </p>
        </aside>
      </div>
      {showOriginal && (
        <Modal
          title="Original template artwork"
          onClose={() => setShowOriginal(false)}
        >
          <div className="modal-body">
            <img
              className="original-template"
              src={asset(birthday ? 78 : [84, 85, 86, 87][current.template])}
              alt="Original supplied template"
            />
            <p className="hint">
              Original artwork is preserved. The birthday preview uses the
              selected recipient’s name and photo.
            </p>
          </div>
        </Modal>
      )}
    </>
  );
}
function variantMessage(
  kind: "birthday" | "festival",
  d: MessageDraft,
  name: string,
) {
  const shortName = titleCase(name).split(" ")[0];
  const birthday = kind === "birthday";
  if (name.includes("&") && birthday)
    return `Namaste ${titleCase(name)},\nWishing you both a very happy anniversary. May the year ahead bring good health and many shared achievements.`;
  if (d.language === "हिंदी")
    return birthday
      ? `नमस्ते ${shortName} जी,\nआपको जन्मदिन की हार्दिक शुभकामनाएँ। आने वाला साल आपके लिए अच्छा स्वास्थ्य और नई उपलब्धियाँ लेकर आए। हमारा पारिवारिक रिश्ता यूँ ही बढ़ता रहे।`
      : "नमस्ते, आपको और आपके परिवार को दीपावली की हार्दिक शुभकामनाएँ। यह त्योहार आपके घर में समृद्धि लाए। आगे भी साथ मिलकर अच्छा काम करने की आशा है।";
  if (d.language.startsWith("मराठी"))
    return birthday
      ? `नमस्कार ${shortName} जी,\nवाढदिवसाच्या हार्दिक शुभेच्छा। येणारे वर्ष उत्तम आरोग्य आणि नवीन यश घेऊन येवो। आपले नाते असेच बहरत राहो।`
      : "नमस्कार, तुम्हाला आणि तुमच्या कुटुंबाला दिवाळीच्या हार्दिक शुभेच्छा। हा सण तुमच्या घरी समृद्धी घेऊन येवो। पुढेही एकत्र चांगले काम करण्याची आशा आहे।";
  if (d.language === "Hinglish")
    return birthday
      ? `Namaste ${shortName} ji,\nJanamdin ki bahut shubhkamnayein! Aapka aane wala saal sehat aur nayi kamyabiyon se bhara ho. Hamara rishta yun hi badhta rahe.`
      : "Namaste, aapko aur aapke parivaar ko Diwali ki shubhkamnayein! Yeh tyohaar aapke ghar mein khushhaali laaye. Aage bhi saath milkar accha kaam karte rahein.";
  if (d.length === "Short")
    return birthday
      ? `Namaste ${shortName} ji, wishing you a very happy birthday and a healthy year ahead!`
      : "Namaste, wishing you and your family a very Happy Diwali! May your home be filled with prosperity.";
  let text = birthday
    ? birthdayText.replace("Rajiv", shortName)
    : d.type === "General"
      ? festivalText
      : festivalPreviewText;
  if (d.type === "Personalised - 2 · alternate")
    text = text.replace("Namaste Rajesh ji,", "Namaste,");
  if (d.tone === "Friendly")
    text = text
      .replace("Namaste", `Hello`)
      .replace("Wishing you", "Sending you warm wishes for");
  if (d.tone === "Quirky")
    text = text
      .replace("Namaste", `A little celebration for you,`)
      .replace(
        "Looking forward to more great work together.",
        "Here’s to brighter days and more great work together.",
      );
  if (d.length === "Long")
    text +=
      "\nThank you for being part of our journey. We look forward to sharing many more milestones together.";
  return text;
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
  const [personal, setPersonal] = useState(personalText);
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
      setDelivery(delivery);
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
            ? "Check the message and recipients before completing the demo."
            : "Choose recipients and add a personal touch where it matters."
        }
      />
      <Steps active={review ? 2 : 1} />
      {review ? (
        <div className="review-message-layout">
          <Panel
            title={
              birthday ? "Recipient" : `${selected.length} selected recipients`
            }
            meta={
              !birthday && (
                <button
                  className="text-button"
                  onClick={() => setReview(false)}
                >
                  Edit selection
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
              <p className="hint">
                Prototype only · no WhatsApp messages will be sent
              </p>
              <Button
                disabled={!birthday && !selected.length}
                icon={Send}
                onClick={send}
              >
                {birthday
                  ? "Complete birthday demo"
                  : `Complete demo · ${selected.length} recipients`}
              </Button>
              <Button
                secondary
                onClick={() =>
                  birthday ? go("/compose?kind=birthday") : setReview(false)
                }
              >
                Back
              </Button>
            </div>
          </Panel>
          <div>
            <MessagePreview draft={draft} name={birthdayName} />
            {Object.keys(draft.personal).length > 0 && (
              <Panel title="Customized messages">
                {Object.entries(draft.personal).map(([id, t]) => (
                  <div className="personal-review" key={id}>
                    <strong>
                      {titleCase(
                        recipients.find((r) => r.id === id)?.name || id,
                      )}
                    </strong>
                    <p>{t}</p>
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
                  {allFiltered ? "Deselect all" : "Select all"}
                  <span>{filtered.length} shown</span>
                </label>
                <span>{selected.length} selected</span>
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
                      className="personalize-button"
                      aria-label={`Customize message for ${titleCase(p.name)}`}
                      onClick={() => {
                        setEditing(p.id);
                        setPersonal(draft.personal[p.id] || personalText);
                      }}
                    >
                      <Settings2 size={16} />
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
              title="Your selection"
              meta={<span className="inline-count">{selected.length}</span>}
            >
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
              {selectedPeople.length ? (
                <p className="selection-names">
                  {selectedPeople
                    .slice(0, 3)
                    .map((p) => titleCase(p.name))
                    .join(", ")}
                  {selectedPeople.length > 3
                    ? ` +${selectedPeople.length - 3} more`
                    : ""}
                </p>
              ) : (
                <p className="description">
                  Select at least one contractor to continue.
                </p>
              )}
              <div className="selection-summary">
                <span>Occasion</span>
                <strong>Diwali · 2 Nov</strong>
                <span>Language</span>
                <strong>{draft.language}</strong>
                <span>Message type</span>
                <strong>{draft.type}</strong>
              </div>
              <Button
                icon={ArrowRight}
                disabled={!selected.length}
                onClick={() => setReview(true)}
              >
                Review message
              </Button>
              <button
                className="text-button selection-clear"
                disabled={!selected.length}
                onClick={() => setSelected([])}
              >
                Clear selection
              </button>
            </Panel>
            <div className="inline-notice compact">
              <ShieldCheck size={17} />
              <p>
                Only selected recipients are included. You can review every
                message before completing the demo.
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
          title={`A message for ${titleCase(editingPerson.name)}`}
          onClose={() => setEditing(null)}
        >
          <div className="modal-body">
            <div className="composer-recipient">
              <Avatar index={editingPerson.image} name={editingPerson.name} />
              <div>
                <strong>{titleCase(editingPerson.name)}</strong>
                <span>{editingPerson.place}</span>
              </div>
              <Tag>{editingPerson.religion}</Tag>
            </div>
            <label className="message-label" htmlFor="personal-message">
              Customized message
            </label>
            <textarea
              id="personal-message"
              rows={9}
              value={personal}
              onChange={(e) => setPersonal(e.target.value)}
            />
            <p className="hint">This version applies only to this recipient.</p>
            <div className="modal-actions">
              <Button secondary onClick={() => setEditing(null)}>
                Cancel
              </Button>
              <Button
                disabled={!personal.trim()}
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
  const [show, setShow] = useState(false);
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
      <Tag green>
        {reference ? "Source confirmation preview" : "Demo completed"}
      </Tag>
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
      <div className="demo-disclaimer">
        <ShieldCheck size={16} />
        {reference
          ? "This reproduces the source “Message Sent” state."
          : "Prototype only."}{" "}
        No messages were sent.
      </div>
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
              text: reference
                ? birthday
                  ? birthdayText
                  : festivalPreviewText
                : delivery?.text || draft.text,
            }}
            name={reference && birthday ? "RAJIV BHAIYA" : birthdayName}
          />
          {!birthday && (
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
        </div>
      )}
      <button className="text-button" onClick={() => go("/reminders")}>
        Return to reminders
        <ArrowRight size={16} />
      </button>
    </div>
  );
}
function Assistant() {
  const { setBirthdayName, setDraft } = useWorkspace();
  return (
    <>
      <PageTitle
        eyebrow="AI · Message assistant"
        title="Make the next message personal"
        description="Start with an occasion, then choose the tone, language, and words that fit."
      />
      <div className="assistant-grid">
        <button
          className="assistant-card"
          onClick={() => {
            setBirthdayName("RAJIV BHAIYA");
            setDraft({ ...initialDraft });
            go("/compose?kind=birthday");
          }}
        >
          <span className="assistant-illustration">
            <Cake size={45} strokeWidth={1.2} />
            <span className="illustration-line" />
          </span>
          <h2>A birthday wish</h2>
          <p>Send Rajiv Bhaiya a thoughtful note for his birthday.</p>
          <span className="text-button">
            Create birthday message
            <ArrowRight size={17} />
          </span>
        </button>
        <button
          className="assistant-card"
          onClick={() => go("/compose?kind=festival")}
        >
          <span className="assistant-illustration warm">
            <Gift size={45} strokeWidth={1.2} />
            <span className="illustration-line" />
          </span>
          <h2>A festival greeting</h2>
          <p>
            Prepare a Diwali greeting and personalize it for your recipients.
          </p>
          <span className="text-button">
            Create festival message
            <ArrowRight size={17} />
          </span>
        </button>
      </div>
      <div className="inline-notice">
        <Sparkles size={19} />
        <p>
          This prototype uses editable message examples. A production AI service
          can connect through the draft adapter described in the developer
          handoff.
        </p>
      </div>
    </>
  );
}
function Account() {
  return (
    <>
      <PageTitle
        title="Your profile"
        description="Your place in the ContractorBhai workspace"
      />
      <Panel>
        <div className="account-profile">
          <Avatar index={0} name="Natwar" size="profile" />
          <div>
            <h2>Natwar</h2>
            <p>Regional Manager · North Zone</p>
            <Tag green>Regional workspace</Tag>
          </div>
        </div>
        <MiniStats
          items={[
            ["Workspace", "ContractorBhai"],
            ["Role", "Regional Manager"],
            ["Zone", "North Zone"],
          ]}
        />
      </Panel>
      <Panel title="About this prototype">
        <p className="description">
          A complete redesign of the supplied ContractorBhai frames. Favorites,
          draft messages, and recipient selections are saved in this browser. No
          live CRM, calling, or WhatsApp service is connected.
        </p>
        <Button secondary icon={Layers} onClick={() => go("/review")}>
          Explore all 12 source frames
        </Button>
      </Panel>
    </>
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
