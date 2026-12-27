import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const MP = { fontFamily: "'Maven Pro', sans-serif" };

function Icon({ children }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

// Por ahora solo existe el home, así que ninguna opción redirige todavía.
const NAV_ITEMS = [
  {
    label: "Home",
    active: true,
    icon: (
      <>
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H5a1 1 0 01-1-1V9.5z" />
        <path d="M9 21V12h6v9" />
      </>
    ),
  },
  {
    label: "Cronograma",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4" />
      </>
    ),
  },
  {
    label: "Planes",
    icon: <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />,
  },
  {
    label: "Hecho",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 12.5l2.5 2.5L16 9.5" />
      </>
    ),
  },
];

export function PlanesLogo() {
  return (
    <span className="flex items-center gap-2 text-2xl" style={MP}>
      <span className="leading-none bg-gradient-to-b from-[#f04a4a] to-[#a80f0f] bg-clip-text text-transparent">♥</span>
      <span className="font-extrabold tracking-tight text-black">Nedule</span>
    </span>
  );
}

export default function PlanesLayout() {
  const { user } = useAuth();
  const initial = user?.[0]?.toUpperCase() ?? "?";

  return (
    <div className="min-h-screen flex flex-col bg-planes-bg text-black" style={MP}>
      {/* ── Desktop Navbar ── */}
      <header className="hidden sm:flex items-center gap-2 px-6 py-3 sticky top-0 z-40 bg-planes-navbar">
        <Link to="/planes" className="mr-4 flex-shrink-0">
          <PlanesLogo />
        </Link>

        <nav className="flex items-center gap-1 flex-1">
          {NAV_ITEMS.map(({ label, active }) => (
            <button
              key={label}
              type="button"
              aria-current={active ? "page" : undefined}
              className={`px-3.5 py-1.5 rounded-lg text-[0.92rem] transition-colors ${
                active ? "bg-planes-card font-semibold" : "font-medium hover:bg-planes-card/40"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* Usuario — todavía sin menú */}
        <button type="button" className="flex items-center gap-2 px-3 py-1.5 rounded-full flex-shrink-0 bg-planes-user">
          <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold bg-planes-navbar text-planes-user-dark">
            {initial}
          </span>
          <span className="font-bold text-[0.9rem]">{user}</span>
        </button>
      </header>

      {/* ── Page content ── */}
      <main className="flex-1 pb-20 sm:pb-0">
        <Outlet />
      </main>

      {/* ── Mobile Bottom Nav ── */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around px-1 py-2 bg-planes-navbar">
        {NAV_ITEMS.map(({ label, active, icon }) => (
          <button
            key={label}
            type="button"
            aria-current={active ? "page" : undefined}
            className="flex flex-col items-center gap-0.5 px-1 py-1"
          >
            <span className={`w-9 h-9 rounded-xl flex items-center justify-center ${active ? "bg-planes-card" : ""}`}>
              <Icon>{icon}</Icon>
            </span>
            <span className={`text-[10px] ${active ? "font-bold" : "font-medium"}`}>{label}</span>
          </button>
        ))}

        {/* Usuario — todavía sin menú */}
        <button type="button" className="flex flex-col items-center gap-0.5 px-1 py-1">
          <span className="w-9 h-9 flex items-center justify-center">
            <span className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold bg-planes-user">{initial}</span>
          </span>
          <span className="text-[10px] font-medium">{user}</span>
        </button>
      </nav>
    </div>
  );
}
