import { NavLink } from "react-router-dom";
import { usePortal } from "../context/PortalContext.jsx";

const navLinks = [
  { to: "/", label: "Study Desk", end: true },
  { to: "/courses", label: "Courses", end: false },
  { to: "/records", label: "Records", end: false },
];

export default function Navbar() {
  const { openQuickAdd } = usePortal();

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6 lg:px-8">
        <NavLink
          to="/"
          end
          className="whitespace-nowrap shrink-0 font-display text-xl font-bold tracking-tight text-ink"
        >
          StudyCorner
        </NavLink>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-4 text-sm font-medium sm:gap-7"
        >
          {navLinks.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `relative py-5 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive ? "text-ink" : "text-ink-muted hover:text-ink"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-0.5 bg-accent"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={() => openQuickAdd()}
            className="whitespace-nowrap shrink-0 rounded-md bg-accent px-3.5 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-accent-hover cursor-pointer sm:px-4"
          >
            <span className="hidden sm:inline">Log Study Record</span>
            <span className="sm:hidden">Log Record</span>
          </button>
        </div>
      </div>
    </header>
  );
}
