import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { to: "/work", label: "Work" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/pricing", label: "Pricing" },
  { to: "/contact", label: "Contact" },
];

const inactiveLinkClassName =
  "rounded-full px-3 py-2 text-muted-foreground hover:bg-surface-2 hover:text-foreground transition-colors";
const activeLinkClassName =
  "rounded-full px-3 py-2 bg-primary text-primary-foreground transition-colors";

function ThemeToggle() {
  function toggleTheme() {
    const currentTheme = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem("vertexel-theme", nextTheme);
    } catch (error) {
      console.warn("Could not save the theme preference.", error);
    }
  }

  return (
    <button
      type="button"
      aria-label="Toggle color theme"
      title="Toggle color theme"
      onClick={toggleTheme}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border hover:bg-surface-2 transition-colors"
    >
      <Sun className="theme-toggle-dark-icon h-4 w-4" aria-hidden="true" />
      <Moon className="theme-toggle-light-icon h-4 w-4" aria-hidden="true" />
    </button>
  );
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? "backdrop-blur-md bg-background/70 border-b border-border" : ""
      }`}
    >
      <nav className="container-x flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="relative inline-block w-6 h-6">
            <span className="absolute inset-0 rotate-45 bg-primary/80" />
            <span className="absolute inset-1 rotate-45 bg-secondary/80" />
          </span>
          <span className="font-semibold tracking-tight text-lg">Vertexel</span>
        </Link>
        <ul className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className={inactiveLinkClassName}
                activeProps={{ className: activeLinkClassName }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            to="/contact"
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:bg-accent-hover transition"
          >
            Book a call
          </Link>
          <button
            type="button"
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-border hover:bg-surface-2 transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-t border-border bg-background/95 backdrop-blur-md"
        >
          <nav className="container-x flex flex-col gap-2 py-4" aria-label="Mobile navigation">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`${inactiveLinkClassName} w-full`}
                activeProps={{ className: `${activeLinkClassName} w-full` }}
                onClick={() => setMobileOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-accent-hover transition"
              onClick={() => setMobileOpen(false)}
            >
              Book a call
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
